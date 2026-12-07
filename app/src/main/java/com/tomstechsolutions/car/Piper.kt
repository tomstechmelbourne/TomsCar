package com.tomstechsolutions.car

import android.content.Context
import android.media.AudioAttributes
import android.media.AudioFormat
import android.media.AudioTrack
import android.os.Handler
import android.os.Looper
import org.apache.commons.compress.archivers.tar.TarArchiveInputStream
import org.apache.commons.compress.compressors.bzip2.BZip2CompressorInputStream
import org.json.JSONObject
import java.io.File
import java.util.concurrent.Executors

/**
 * 0.9.17 (#171): Piper English voice that runs on the phone, with no network once downloaded.
 * The voice (en_GB "Cori", recorded from public-domain LibriVox readings, about 65 MB) is not inside the app:
 * Settings › Giọng Nói › "Tải Giọng Piper" downloads it once. The speech engine is sherpa-onnx (Apache-2.0).
 * Everything here is optional — if the engine library is missing (emulator) or the voice is not downloaded,
 * the Android en-AU voice is used instead.
 */
object Piper {
    private const val NAME = "vits-piper-en_GB-cori-medium"
    private const val URL = "https://github.com/k2-fsa/sherpa-onnx/releases/download/tts-models/$NAME.tar.bz2"
    private const val SIZE_MB = 65
    private lateinit var ctx: Context
    private val bg = Executors.newSingleThreadExecutor()
    private val main = Handler(Looper.getMainLooper())
    @Volatile private var tts: Any? = null
    @Volatile var downloading = false; private set
    @Volatile private var pct = 0
    @Volatile private var err = ""
    @Volatile private var track: AudioTrack? = null
    @Volatile var sess = 0   // 0.9.28 (#329): audio session with the Tăng âm enhancer (0 = none)
    @Volatile var vol = 1f   // 0.9.19 (#199): assistant loudness
    @Volatile private var speakId = 0
    private var onChange: () -> Unit = {}

    fun init(c: Context, changed: () -> Unit) { ctx = c.applicationContext; onChange = changed }
    private fun dir() = File(ctx.filesDir, "piper/$NAME")
    private fun model() = File(dir(), "en_GB-cori-medium.onnx")
    fun ready(): Boolean = ::ctx.isInitialized && model().isFile && File(dir(), "tokens.txt").isFile && File(dir(), "espeak-ng-data").isDirectory

    fun state(): JSONObject {
        val o = JSONObject().put("size", SIZE_MB).put("name", "Cori (Anh-Anh)")
        if (!::ctx.isInitialized) return o
        o.put("ok", ready()).put("dl", downloading).put("pct", pct)
        if (err.isNotEmpty()) o.put("err", err)
        if (ready()) { if (mbCache < 0) mbCache = (dir().walkTopDown().filter { it.isFile }.sumOf { it.length() } / 1048576).toInt(); o.put("mb", mbCache) } else mbCache = -1
        if (ready()) o.put("engine", engineOk())
        return o
    }

    @Volatile private var mbCache = -1
    private var engineChecked: Boolean? = null
    private fun engineOk(): Boolean {
        engineChecked?.let { return it }
        val ok = try { System.loadLibrary("onnxruntime"); System.loadLibrary("sherpa-onnx-jni"); true } catch (_: Throwable) { false }
        engineChecked = ok; return ok
    }

    fun cmd(arg: String) { when (arg) { "dl" -> download(); "del" -> delete() } }

    private fun download() {
        if (downloading || ready()) return
        downloading = true; pct = 0; err = ""; onChange()
        bg.execute {
            val tmp = File(ctx.cacheDir, "$NAME.tar.bz2")
            try {
                var url = java.net.URL(URL); var c: java.net.HttpURLConnection
                var hops = 0
                while (true) {   // GitHub sends the file from another host: follow the redirects ourselves (https → https)
                    c = url.openConnection() as java.net.HttpURLConnection
                    c.instanceFollowRedirects = false; c.connectTimeout = 15000; c.readTimeout = 30000
                    c.setRequestProperty("User-Agent", "TomsCar/0.9.29")
                    val code = c.responseCode
                    if (code in 300..399 && hops < 6) { url = java.net.URL(url, c.getHeaderField("Location")); c.disconnect(); hops++; continue }
                    if (code !in 200..299) throw Exception("HTTP $code")
                    break
                }
                val total = c.contentLengthLong.coerceAtLeast(1)
                var got = 0L; var lastPush = 0L
                c.inputStream.use { ins -> tmp.outputStream().use { out ->
                    val b = ByteArray(65536); var n: Int
                    while (ins.read(b).also { n = it } > 0) { out.write(b, 0, n); got += n
                        val p = (got * 90 / total).toInt(); if (p != pct && System.currentTimeMillis() - lastPush > 700) { pct = p; lastPush = System.currentTimeMillis(); main.post { onChange() } } }
                } }
                // unpack (only paths inside the voice folder are written)
                val root = File(ctx.filesDir, "piper").apply { mkdirs() }
                val rootPath = root.canonicalPath + File.separator
                TarArchiveInputStream(BZip2CompressorInputStream(tmp.inputStream().buffered())).use { tar ->
                    var e = tar.nextEntry
                    while (e != null) {
                        val f = File(root, e.name)
                        if (!f.canonicalPath.startsWith(rootPath)) throw Exception("bad path")
                        if (e.isDirectory) f.mkdirs() else { f.parentFile?.mkdirs(); f.outputStream().use { tar.copyTo(it) } }
                        e = tar.nextEntry
                    }
                }
                pct = 100
                if (!ready()) throw Exception("voice files missing")
            } catch (e: Exception) { err = e.message ?: "lỗi"; try { dir().deleteRecursively() } catch (_: Exception) {} }
            finally { tmp.delete(); downloading = false; main.post { onChange() } }
        }
    }

    private fun delete() { stop(); bg.execute { tts = null; try { File(ctx.filesDir, "piper").deleteRecursively() } catch (_: Exception) {}; main.post { onChange() } } }

    private fun engine(): com.k2fsa.sherpa.onnx.OfflineTts? {
        (tts as? com.k2fsa.sherpa.onnx.OfflineTts)?.let { return it }
        if (!ready() || !engineOk()) return null
        return try {
            val d = dir().absolutePath
            val cfg = com.k2fsa.sherpa.onnx.OfflineTtsConfig(
                model = com.k2fsa.sherpa.onnx.OfflineTtsModelConfig(
                    vits = com.k2fsa.sherpa.onnx.OfflineTtsVitsModelConfig(model = "$d/en_GB-cori-medium.onnx", tokens = "$d/tokens.txt", dataDir = "$d/espeak-ng-data"),
                    numThreads = 2, debug = false, provider = "cpu"),
                maxNumSentences = 2)
            com.k2fsa.sherpa.onnx.OfflineTts(null, cfg).also { tts = it }
        } catch (_: Throwable) { null }
    }

    /** Speak in the background; [done] runs on the main thread (true = spoken, false = Piper could not speak). */
    fun speak(text: String, rate: Float, done: (Boolean) -> Unit) {
        val id = ++speakId
        stopTrack()
        bg.execute {
            val t = engine()
            if (t == null) { main.post { done(false) }; return@execute }
            val audio = try { t.generate(text, 0, rate.coerceIn(0.7f, 1.4f)) } catch (_: Throwable) { null }
            if (audio == null || audio.samples.isEmpty() || id != speakId) { main.post { done(audio != null && id != speakId) }; return@execute }
            try {
                val sr = audio.sampleRate
                val tr = AudioTrack.Builder()
                    .setAudioAttributes(AudioAttributes.Builder().setUsage(AudioAttributes.USAGE_ASSISTANCE_NAVIGATION_GUIDANCE).setContentType(AudioAttributes.CONTENT_TYPE_SPEECH).build())
                    .setAudioFormat(AudioFormat.Builder().setEncoding(AudioFormat.ENCODING_PCM_FLOAT).setSampleRate(sr).setChannelMask(AudioFormat.CHANNEL_OUT_MONO).build())
                    .setTransferMode(AudioTrack.MODE_STATIC).setBufferSizeInBytes(audio.samples.size * 4).apply { if (sess != 0) setSessionId(sess) }.build()
                tr.write(audio.samples, 0, audio.samples.size, AudioTrack.WRITE_BLOCKING); try { tr.setVolume(vol) } catch (_: Throwable) {}
                track = tr; tr.play()
                val ms = audio.samples.size * 1000L / sr
                main.postDelayed({ if (track === tr) { stopTrack() }; done(true) }, ms + 150)
            } catch (_: Throwable) { main.post { done(false) } }
        }
    }
    private fun stopTrack() { val t = track; track = null; try { t?.stop(); t?.release() } catch (_: Throwable) {} }
    fun stop() { speakId++; stopTrack() }
}
