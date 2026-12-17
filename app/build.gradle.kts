import java.util.Properties
plugins {
    id("com.android.application")
    id("org.jetbrains.kotlin.android")
}

// CI passes the highest platform it can install (-Ptc.sdk=37), falls back to 36.
val tcSdk = (project.findProperty("tc.sdk") as String?)?.toIntOrNull() ?: 36

val signProps = Properties().apply { val f = file("signing.properties"); if (f.exists()) f.inputStream().use { load(it) } }

android {
    namespace = "com.tomstechsolutions.car"
    compileSdk = tcSdk

    defaultConfig {
        applicationId = "com.tomstechsolutions.car"
        minSdk = 29
        targetSdk = tcSdk
        versionCode = 9370
        versionName = "0.9.37-beta"
        ndk { abiFilters += listOf("arm64-v8a", "armeabi-v7a", "x86_64") }
    }

    signingConfigs {
        create("release") {
            storeFile = file("tomscar.keystore")
            storePassword = signProps.getProperty("storePassword")
            keyAlias = signProps.getProperty("keyAlias")
            keyPassword = signProps.getProperty("keyPassword")
        }
    }
    // the signing key is unpacked by the workflow from app/signing.enc (secret SIGN_SECRET); without it local builds use the debug key
    val relSign = if (signProps.isEmpty) signingConfigs.getByName("debug") else signingConfigs.getByName("release")

    buildTypes {
        release {
            isMinifyEnabled = false
            signingConfig = relSign
        }
        debug { signingConfig = relSign }
    }
    compileOptions {
        sourceCompatibility = JavaVersion.VERSION_17
        targetCompatibility = JavaVersion.VERSION_17
    }
    kotlin { compilerOptions { jvmTarget.set(org.jetbrains.kotlin.gradle.dsl.JvmTarget.JVM_17) } }
    buildFeatures { buildConfig = true }
    lint { abortOnError = false; checkReleaseBuilds = false }
    // 0.9.17 (#171): the Piper engine only for real phones (arm64) — the emulators and old 32-bit phones fall back
    // to the Android voice; native libraries are stored compressed so the app grows by ~10 MB, not ~26 MB
    packaging {
        jniLibs {
            useLegacyPackaging = true
            excludes += listOf("lib/x86_64/libonnxruntime.so", "lib/x86_64/libsherpa-onnx-*.so", "lib/x86/**",
                "lib/armeabi-v7a/libonnxruntime.so", "lib/armeabi-v7a/libsherpa-onnx-*.so",
                "lib/*/libsherpa-onnx-c-api.so", "lib/*/libsherpa-onnx-cxx-api.so")
        }
    }
}

dependencies {
    implementation("androidx.core:core-ktx:1.16.0")
    implementation("androidx.webkit:webkit:1.14.0")
    implementation("com.alphacephei:vosk-android:0.3.47@aar")
    implementation("net.java.dev.jna:jna:5.13.0@aar")
    // 0.9.15 (#138): the music player built into Tom's Car (background playback, car / headset buttons, lock screen)
    val media3 = "1.8.0"
    implementation("androidx.media3:media3-exoplayer:$media3")
    implementation("androidx.media3:media3-exoplayer-hls:$media3")
    implementation("androidx.media3:media3-session:$media3")
    // 0.9.17 (#171): Piper English voice — sherpa-onnx engine (Apache-2.0; the .aar is fetched by CI into app/libs)
    // and bzip2/tar to unpack the downloaded voice
    implementation(files("libs/sherpa-onnx.aar"))
    implementation("org.apache.commons:commons-compress:1.27.1")
    // 0.9.35 (#430): Z Fold half-folded (Flex Mode) — where the fold is
    implementation("androidx.window:window:1.3.0")
    implementation("androidx.window:window-java:1.3.0")
}
