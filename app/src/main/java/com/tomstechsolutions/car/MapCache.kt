package com.tomstechsolutions.car

import android.content.Context
import android.net.Uri
import android.webkit.WebResourceResponse
import java.io.ByteArrayInputStream
import java.io.File
import java.net.HttpURLConnection
import java.net.URL
import java.security.MessageDigest

/**
 * 0.9.38 (#489): the vector map (OpenFreeMap: style, tiles, fonts, icons) is kept in the phone as it loads,
 * and the map pieces along a trip are fetched ahead (the page asks for them). With no signal the map is drawn
 * from what is kept, so the route map still works offline. Map pieces younger than 7 days are used without
 * downloading again (saves data); the store keeps at most about 400 MB (oldest removed first).
 */
object MapCache {
    private lateinit var dir: File
    private const val HOST = "tiles.openfreemap.org"
    private const val MAX = 400L * 1024 * 1024
    private const val FRESH = 7L * 24 * 3600_000
    @Volatile private var since = 0L

    fun init(c: Context) { dir = File(c.cacheDir, "ofm").apply { mkdirs() } }

    /** map pieces carry a weekly version in their path (planet/20261217_.../z/x/y.pbf); the key leaves it out so a kept piece still matches next week */
    private fun key(u: Uri): String {
        val p = (u.path ?: "").replace(Regex("/planet/[^/]+/"), "/planet/v/")
        val md = MessageDigest.getInstance("MD5").digest((p + "?" + (u.query ?: "")).toByteArray())
        return md.joinToString("") { "%02x".format(it) }
    }

    private fun mime(path: String) = when {
        path.endsWith(".pbf") -> "application/x-protobuf"
        path.endsWith(".png") -> "image/png"
        path.endsWith(".json") || !path.contains('.') -> "application/json"
        else -> "application/octet-stream"
    }

    private fun resp(bytes: ByteArray, path: String, gz: Boolean): WebResourceResponse {
        val h = HashMap<String, String>(); h["Access-Control-Allow-Origin"] = "*"; h["Cache-Control"] = "max-age=86400"
        if (gz) h["Content-Encoding"] = "gzip"
        return WebResourceResponse(mime(path), null, 200, "OK", h, ByteArrayInputStream(bytes))
    }

    fun intercept(u: Uri, method: String): WebResourceResponse? {
        if (!::dir.isInitialized || method != "GET" || u.host != HOST) return null
        val path = u.path ?: ""; val k = key(u); val f = File(dir, k); val gzf = File(dir, "$k.gz")
        val kept = if (f.exists()) f else if (gzf.exists()) gzf else null
        val tile = path.endsWith(".pbf")
        if (kept != null && tile && System.currentTimeMillis() - kept.lastModified() < FRESH) return try { resp(kept.readBytes(), path, kept === gzf) } catch (_: Exception) { null }
        return try {
            val c = URL(u.toString()).openConnection() as HttpURLConnection
            c.connectTimeout = 8000; c.readTimeout = 12000; c.setRequestProperty("User-Agent", "TomsCar (Android)"); c.setRequestProperty("Accept-Encoding", "identity")
            try {
                if (c.responseCode != 200) { if (kept != null) resp(kept.readBytes(), path, kept === gzf) else null }
                else {
                    val b = c.inputStream.use { it.readBytes() }
                    try { f.writeBytes(b); gzf.delete(); trimSoon() } catch (_: Exception) {}
                    resp(b, path, false)
                }
            } finally { c.disconnect() }
        } catch (_: Exception) {
            /* no signal: draw from what is kept, however old */
            if (kept != null) try { resp(kept.readBytes(), path, kept === gzf) } catch (_: Exception) { null } else null
        }
    }

    private fun trimSoon() {
        val now = System.currentTimeMillis(); if (now - since < 120_000) return; since = now
        Thread {
            try {
                val fs = dir.listFiles() ?: return@Thread
                var total = fs.sumOf { it.length() }; if (total <= MAX) return@Thread
                fs.sortedBy { it.lastModified() }.forEach { if (total > MAX * 0.85) { total -= it.length(); it.delete() } }
            } catch (_: Exception) {}
        }.start()
    }

    /** how much map is kept, for Cài Đặt › Bản Đồ */
    fun sizeMb(): Int = if (!::dir.isInitialized) 0 else ((dir.listFiles()?.sumOf { it.length() } ?: 0L) / (1024 * 1024)).toInt()
}
