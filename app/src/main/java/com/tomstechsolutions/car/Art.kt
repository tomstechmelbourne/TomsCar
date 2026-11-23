package com.tomstechsolutions.car

import android.content.Context
import android.graphics.Bitmap
import android.graphics.BitmapFactory
import android.graphics.Canvas
import android.graphics.drawable.BitmapDrawable
import android.graphics.drawable.Drawable
import android.util.Base64
import java.io.ByteArrayOutputStream

// 0.9.18 (#182): small album covers and source-app icons for the music bar, as data URLs.
// Each picture is made once and kept (the bar asks about once a second), so the phone does not redo the work.
object Art {
    private val covers = object : LinkedHashMap<String, String>(16, 0.75f, true) {
        override fun removeEldestEntry(e: MutableMap.MutableEntry<String, String>?) = size > 12
    }
    private val icons = HashMap<String, String>()

    private fun toUrl(b: Bitmap, px: Int, png: Boolean): String {
        val s = Bitmap.createScaledBitmap(b, px, px, true)
        val out = ByteArrayOutputStream()
        s.compress(if (png) Bitmap.CompressFormat.PNG else Bitmap.CompressFormat.JPEG, 72, out)
        if (s !== b) s.recycle()
        return (if (png) "data:image/png;base64," else "data:image/jpeg;base64,") + Base64.encodeToString(out.toByteArray(), Base64.NO_WRAP)
    }

    @Synchronized fun cover(key: String, bmp: Bitmap?): String {
        if (key.isBlank()) return ""
        covers[key]?.let { return it }
        if (bmp == null || bmp.width < 8 || bmp.height < 8) return ""
        val u = try { toUrl(bmp, 112, false) } catch (_: Throwable) { "" }
        covers[key] = u
        return u
    }

    @Synchronized fun coverBytes(key: String, bytes: ByteArray?): String {
        if (key.isBlank()) return ""
        covers[key]?.let { return it }
        if (bytes == null || bytes.isEmpty()) return ""
        val b = try { BitmapFactory.decodeByteArray(bytes, 0, bytes.size) } catch (_: Throwable) { null }
        return cover(key, b)
    }

    private fun draw(d: Drawable, px: Int): Bitmap {
        if (d is BitmapDrawable && d.bitmap != null) return d.bitmap
        val b = Bitmap.createBitmap(px, px, Bitmap.Config.ARGB_8888)
        val c = Canvas(b); d.setBounds(0, 0, px, px); d.draw(c); return b
    }

    @Synchronized fun appIcon(ctx: Context, pkg: String): String {
        if (pkg.isBlank()) return ""
        icons[pkg]?.let { return it }
        val u = try { toUrl(draw(ctx.packageManager.getApplicationIcon(pkg), 64), 48, true) } catch (_: Throwable) { "" }
        icons[pkg] = u
        return u
    }
}
