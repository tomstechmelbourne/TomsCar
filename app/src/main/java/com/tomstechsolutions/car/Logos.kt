package com.tomstechsolutions.car

import android.content.Context
import android.graphics.Bitmap
import android.graphics.BitmapFactory
import android.graphics.Canvas
import android.util.Base64
import org.json.JSONArray
import java.io.ByteArrayOutputStream
import java.io.File
import java.net.HttpURLConnection
import java.net.URL
import java.util.concurrent.Executors

/**
 * 0.9.37 (#468): each station's own logo (the "favicon" the free radio directory keeps), fetched once and kept in the phone,
 * so the station list shows logos without using data again. A station with no logo gets the initials circle on the web side.
 * 0.9.38 (#487): logos fetched at build time on GitHub are packed into the app (assets/rlogos) and used first; a logo that arrives later
 * is pushed to the list straight away (onNew); no logo → try the station's website icon; try again after 1 day, not 7.
 */
object Logos {
    private lateinit var dir: File
    private lateinit var app: Context
    private val q = Executors.newSingleThreadExecutor()
    private val busy = HashSet<String>()
    private val mem = HashMap<String, String>()
    private var ua = "TomsCar"
    var onNew: ((String, String) -> Unit)? = null
    private val hosts = listOf("de1.api.radio-browser.info", "nl1.api.radio-browser.info", "at1.api.radio-browser.info", "de2.api.radio-browser.info")

    fun init(c: Context, userAgent: String) { app = c.applicationContext; ua = userAgent; dir = File(app.filesDir, "logos").apply { mkdirs() } }
    private fun key(name: String) = Integer.toHexString(name.lowercase().trim().hashCode())
    private val prefs by lazy { app.getSharedPreferences("tc_logos", Context.MODE_PRIVATE) }

    /** The logo as a data: address if it is in the phone; otherwise "" and it is fetched in the background. */
    @Synchronized fun img(name: String, query: String, favicon: String = ""): String {
        if (!::dir.isInitialized || name.isBlank()) return ""
        val k = key(name)
        mem[k]?.let { return it }
        val f = File(dir, "$k.png")
        if (f.exists() && f.length() > 0) { val d = "data:image/png;base64," + Base64.encodeToString(f.readBytes(), Base64.NO_WRAP); mem[k] = d; return d }
        try { app.assets.open("rlogos/$k.png").use { val d = "data:image/png;base64," + Base64.encodeToString(it.readBytes(), Base64.NO_WRAP); mem[k] = d; return d } } catch (_: Exception) {}
        val tried = prefs.getLong("t_$k", 0L)
        if (System.currentTimeMillis() - tried > 24 * 3600_000L && busy.add(k)) q.execute { try { fetch(k, name, query.ifBlank { name }, favicon) } finally { synchronized(this) { busy.remove(k) } } }
        return ""
    }

    private fun get(u: String, t: Int = 9000): ByteArray? {
        var url = u; var hops = 0
        while (hops < 6) {
            val c = URL(url).openConnection() as HttpURLConnection
            c.instanceFollowRedirects = false; c.connectTimeout = t; c.readTimeout = t; c.setRequestProperty("User-Agent", ua)
            try {
                val code = c.responseCode
                if (code in 300..399) { url = URL(URL(url), c.getHeaderField("Location")).toString(); hops++; continue }
                if (code >= 400) return null
                val len = c.contentLength; if (len > 600_000) return null
                return c.inputStream.use { it.readBytes() }.takeIf { it.size <= 600_000 }
            } finally { c.disconnect() }
        }
        return null
    }

    private fun decode(u: String): Bitmap? { if (!u.startsWith("http")) return null
        val bytes = try { get(u) } catch (_: Exception) { null } ?: return null
        val b = try { BitmapFactory.decodeByteArray(bytes, 0, bytes.size) } catch (_: Throwable) { null } ?: return null   /* PNG, JPG, GIF, WEBP and ICO; SVG gives null */
        return if (b.width < 16 || b.height < 16) null else b }
    /** 0.9.38: the directory's servers change — ask for the current list (kept for the app's run), fall back to the known ones */
    @Volatile private var srv: List<String>? = null
    private fun servers(): List<String> { srv?.let { return it }
        val l = try {
            val a = JSONArray(String(get("https://all.api.radio-browser.info/json/servers", 8000) ?: ByteArray(0), Charsets.UTF_8))
            (0 until a.length()).map { a.getJSONObject(it).optString("name") }.filter { it.endsWith("radio-browser.info") }.distinct().ifEmpty { hosts }
        } catch (_: Exception) { hosts }
        srv = l; return l }
    /** 0.9.38: TuneIn's public station search has a logo for most stations the directory has no picture for */
    private fun tunein(q: String): String = try {
        val o = org.json.JSONObject(String(get("https://opml.radiotime.com/Search.ashx?render=json&types=station&query=" + java.net.URLEncoder.encode(q, "UTF-8")) ?: ByteArray(0), Charsets.UTF_8))
        val b = o.optJSONArray("body") ?: JSONArray(); var u = ""
        val want = q.lowercase().split(Regex("[^\\p{L}0-9]+")).filter { it.isNotBlank() }.toSet()
        for (i in 0 until b.length()) { val it = b.getJSONObject(i); val img = it.optString("image"); if (!img.startsWith("http")) continue
            val got = it.optString("text").lowercase().split(Regex("[^\\p{L}0-9]+")).toSet(); if (want.isEmpty() || want.count { w -> w in got } * 10 >= want.size * 6) { u = img; break } }
        u
    } catch (_: Exception) { "" }
    private fun host(u: String) = try { URL(u).host.removePrefix("www.") } catch (_: Exception) { "" }

    private fun fetch(k: String, name: String, query: String, fav0: String) {
        prefs.edit().putLong("t_$k", System.currentTimeMillis()).apply()
        var fav = fav0; var home = ""
        for (h in servers()) {
            if (fav.isNotBlank()) break
            try {
                val a = JSONArray(String(get("https://$h/json/stations/search?name=${java.net.URLEncoder.encode(query, "UTF-8")}&hidebroken=true&order=votes&reverse=true&limit=8") ?: continue, Charsets.UTF_8))
                for (i in 0 until a.length()) { val o = a.getJSONObject(i); if (home.isBlank()) home = o.optString("homepage"); val f = o.optString("favicon"); if (f.startsWith("http")) { fav = f; break } }
                break
            } catch (_: Exception) {}
        }
        /* the directory's picture first; if it is missing, an SVG or broken, the website's own icon */
        val site = host(home.ifBlank { fav })
        val b = decode(fav) ?: decode(tunein(query)) ?: (if (site.isNotBlank()) decode("https://www.google.com/s2/favicons?domain=$site&sz=128") else null) ?: return
        val px = 96; val sc = minOf(px.toFloat() / b.width, px.toFloat() / b.height)
        val out = Bitmap.createBitmap(px, px, Bitmap.Config.ARGB_8888)
        val cv = Canvas(out); val w = b.width * sc; val h = b.height * sc
        cv.drawBitmap(Bitmap.createScaledBitmap(b, maxOf(1, w.toInt()), maxOf(1, h.toInt()), true), (px - w) / 2f, (px - h) / 2f, null)
        val bo = ByteArrayOutputStream(); out.compress(Bitmap.CompressFormat.PNG, 100, bo)
        File(dir, "$k.png").writeBytes(bo.toByteArray())
        val d = "data:image/png;base64," + Base64.encodeToString(bo.toByteArray(), Base64.NO_WRAP)
        synchronized(this) { mem[k] = d }
        try { onNew?.invoke(name, d) } catch (_: Exception) {}
    }
}
