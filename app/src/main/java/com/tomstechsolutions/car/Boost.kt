package com.tomstechsolutions.car

import android.Manifest
import android.content.Context
import android.content.pm.PackageManager
import android.media.AudioManager
import android.media.audiofx.LoudnessEnhancer
import android.media.audiofx.Visualizer
import android.os.Handler
import android.os.Looper

/** 0.9.28 (#329): "Tăng âm" — makes music / radio / podcast, the navigation voice and Hey Tom louder than 100 %.
 *  Uses Android's LoudnessEnhancer, which has its own limiter, so loud songs are held back instead of crackling.
 *  100 % = off; 200 % = +10 dB (about twice as loud to the ear).
 *  Also (#321): Visualizer on the music so the wave on the music bar can follow the beat (needs the microphone permission). */
object Boost {
    private val main = Handler(Looper.getMainLooper())
    private var ctx: Context? = null

    var music = 100; private set
    var nav = 100; private set
    var asst = 100; private set

    private fun mb(p: Int) = ((p - 100).coerceIn(0, 100) * 10)   // millibels: 0 … 1000 (= +10 dB)

    fun init(c: Context) {
        ctx = c.applicationContext
        val sp = c.getSharedPreferences("tc_boost", Context.MODE_PRIVATE)
        music = sp.getInt("music", 100); nav = sp.getInt("nav", 100); asst = sp.getInt("asst", 100)
    }
    private fun save() { ctx?.getSharedPreferences("tc_boost", Context.MODE_PRIVATE)?.edit()?.putInt("music", music)?.putInt("nav", nav)?.putInt("asst", asst)?.apply() }

    // ---------- music ----------
    private var musSess = 0
    private var musEnh: LoudnessEnhancer? = null
    fun attachMusic(sess: Int) {
        if (sess == musSess && musEnh != null) return
        try { musEnh?.release() } catch (_: Throwable) {}; musEnh = null
        musSess = sess
        if (sess != 0) try { musEnh = LoudnessEnhancer(sess).apply { setTargetGain(mb(music)); enabled = music > 100 } } catch (_: Throwable) { musEnh = null }
        if (beatOn) startBeat()
    }
    fun setMusic(p: Int) { music = p.coerceIn(100, 200); try { musEnh?.setTargetGain(mb(music)); musEnh?.enabled = music > 100 } catch (_: Throwable) {}; save() }

    // ---------- voices: each kind gets its own audio session with its own enhancer ----------
    private var navSess = 0; private var asSess = 0
    private var navEnh: LoudnessEnhancer? = null; private var asEnh: LoudnessEnhancer? = null
    private fun newSess(): Int = try { (ctx!!.getSystemService(Context.AUDIO_SERVICE) as AudioManager).generateAudioSessionId() } catch (_: Throwable) { 0 }
    /** Session id for a voice ("nav" or "asst"); 0 = let Android pick (no boost). */
    fun voiceSess(kind: String): Int {
        val isNav = kind != "asst"
        val pct = if (isNav) nav else asst
        if (pct <= 100) return 0
        if (isNav) {
            if (navSess == 0) { navSess = newSess(); try { navEnh = LoudnessEnhancer(navSess) } catch (_: Throwable) { navEnh = null } }
            try { navEnh?.setTargetGain(mb(nav)); navEnh?.enabled = true } catch (_: Throwable) {}
            return if (navEnh != null) navSess else 0
        }
        if (asSess == 0) { asSess = newSess(); try { asEnh = LoudnessEnhancer(asSess) } catch (_: Throwable) { asEnh = null } }
        try { asEnh?.setTargetGain(mb(asst)); asEnh?.enabled = true } catch (_: Throwable) {}
        return if (asEnh != null) asSess else 0
    }
    fun setVoices(n: Int, a: Int) { nav = n.coerceIn(100, 200); asst = a.coerceIn(100, 200); save() }
    fun reset() { setMusic(100); setVoices(100, 100) }

    // ---------- beat for the music wave (#321) ----------
    private var vis: Visualizer? = null
    private var beatOn = false
    var onBeat: ((String) -> Unit)? = null
    private var lastSend = 0L
    fun hasMic(): Boolean = ctx?.checkSelfPermission(Manifest.permission.RECORD_AUDIO) == PackageManager.PERMISSION_GRANTED
    fun beat(on: Boolean) { beatOn = on; if (on) startBeat() else stopBeat() }
    private fun startBeat() {
        stopBeat()
        if (!beatOn || musSess == 0 || !hasMic()) return
        try {
            val v = Visualizer(musSess)
            v.captureSize = Visualizer.getCaptureSizeRange()[0].coerceAtLeast(128)
            v.setDataCaptureListener(object : Visualizer.OnDataCaptureListener {
                override fun onWaveFormDataCapture(vz: Visualizer?, w: ByteArray?, rate: Int) {}
                override fun onFftDataCapture(vz: Visualizer?, f: ByteArray?, rate: Int) {
                    if (f == null) return
                    val now = System.currentTimeMillis(); if (now - lastSend < 70) return; lastSend = now
                    // 8 bands, low → high, each 0…99
                    val n = f.size / 2; val edges = intArrayOf(1, 2, 3, 5, 8, 13, 21, 34, n.coerceAtLeast(35))
                    val sb = StringBuilder()
                    for (b in 0 until 8) {
                        var m = 0.0; val a = edges[b].coerceAtMost(n - 1); val z = edges[b + 1].coerceAtMost(n)
                        for (k in a until z) { val re = f[2 * k].toDouble(); val im = f[2 * k + 1].toDouble(); m = maxOf(m, Math.hypot(re, im)) }
                        val lv = (Math.log10(1 + m) / Math.log10(129.0) * 99).toInt().coerceIn(0, 99)
                        if (b > 0) sb.append(','); sb.append(lv)
                    }
                    val s = sb.toString(); main.post { onBeat?.invoke(s) }
                }
            }, (Visualizer.getMaxCaptureRate() / 2).coerceAtMost(20000), false, true)
            v.enabled = true
            vis = v
        } catch (_: Throwable) { vis = null }
    }
    private fun stopBeat() { try { vis?.enabled = false; vis?.release() } catch (_: Throwable) {}; vis = null }
}
