package com.tomstechsolutions.car

import android.app.PendingIntent
import android.content.Intent
import androidx.annotation.OptIn
import androidx.media3.common.AudioAttributes
import androidx.media3.common.C
import androidx.media3.common.Player
import androidx.media3.common.util.UnstableApi
import androidx.media3.exoplayer.ExoPlayer
import androidx.media3.session.MediaSession
import androidx.media3.session.MediaSessionService

/**
 * 0.9.15 (#138): background playback for the music built into Tom's Car (songs in the phone, radio, podcasts).
 * The session is what the car's Bluetooth buttons, steering-wheel buttons, headsets and the lock screen control.
 * Audio focus is handled by the player: a phone call pauses it and it plays on after the call; the navigation
 * voice makes it duck.
 */
@OptIn(UnstableApi::class)
class MusicService : MediaSessionService() {
    private var session: MediaSession? = null

    override fun onCreate() {
        super.onCreate()
        // 0.9.27 (#307): radio and podcasts keep more ahead (up to 2 minutes), so a weak signal while driving does not stop the sound
        val load = androidx.media3.exoplayer.DefaultLoadControl.Builder()
            .setBufferDurationsMs(30_000, 120_000, 2_500, 6_000)
            .setPrioritizeTimeOverSizeThresholds(true).build()
        val p = ExoPlayer.Builder(this)
            .setAudioAttributes(AudioAttributes.Builder().setUsage(C.USAGE_MEDIA).setContentType(C.AUDIO_CONTENT_TYPE_MUSIC).build(), true)
            .setHandleAudioBecomingNoisy(true)
            .setWakeMode(C.WAKE_MODE_NETWORK)
            .setLoadControl(load)
            .setMediaSourceFactory(androidx.media3.exoplayer.source.DefaultMediaSourceFactory(TapFactory(this)))   /* 0.9.37 (#463): tap:// = the radio kept in memory */
            .build()
        Boost.attachMusic(p.audioSessionId)   // 0.9.28 (#329/#321)
        p.addListener(object : Player.Listener {
            override fun onAudioSessionIdChanged(audioSessionId: Int) { Boost.attachMusic(audioSessionId) }
            override fun onIsPlayingChanged(isPlaying: Boolean) { if (!isPlaying) Music.saveLast() }
            override fun onMediaItemTransition(mediaItem: androidx.media3.common.MediaItem?, reason: Int) { Music.saveLast() }
            // 0.9.27 (#307): Nhật Ký Phát Nhạc — every stop and start, and why
            override fun onPlayWhenReadyChanged(playWhenReady: Boolean, reason: Int) {
                // 0.9.31 (#347): the watchdog only steps in when the music stopped without Tom asking
                if (playWhenReady || reason == Player.PLAY_WHEN_READY_CHANGE_REASON_USER_REQUEST || reason == Player.PLAY_WHEN_READY_CHANGE_REASON_END_OF_MEDIA_ITEM) Music.wdArm(null)
                else Music.wdArm(when (reason) { Player.PLAY_WHEN_READY_CHANGE_REASON_AUDIO_FOCUS_LOSS -> "app khác giành loa hẳn"; Player.PLAY_WHEN_READY_CHANGE_REASON_AUDIO_BECOMING_NOISY -> "Bluetooth vừa ngắt"; else -> "lý do $reason" })
                Music.log((if (playWhenReady) "▶ Phát lại" else "⏸ Dừng") + " · " + when (reason) {
                    Player.PLAY_WHEN_READY_CHANGE_REASON_USER_REQUEST -> if (Music.ownCmdRecent()) "do Tom bấm trong app" else "lệnh từ ngoài (" + (lastFrom.ifEmpty { "đầu xe / Bluetooth / tai nghe / app khác" }) + ")"
                    Player.PLAY_WHEN_READY_CHANGE_REASON_AUDIO_FOCUS_LOSS -> "app khác giành loa hẳn"
                    Player.PLAY_WHEN_READY_CHANGE_REASON_AUDIO_BECOMING_NOISY -> "Bluetooth / tai nghe vừa ngắt"
                    Player.PLAY_WHEN_READY_CHANGE_REASON_REMOTE -> "lệnh từ thiết bị khác"
                    Player.PLAY_WHEN_READY_CHANGE_REASON_END_OF_MEDIA_ITEM -> "hết bài"
                    else -> "lý do $reason" })
            }
            override fun onPlaybackSuppressionReasonChanged(r: Int) {
                if (r != Player.PLAYBACK_SUPPRESSION_REASON_NONE) Music.noteCtx("app khác giành loa (" + Music.focusHolder() + ")")
                if (r == Player.PLAYBACK_SUPPRESSION_REASON_TRANSIENT_AUDIO_FOCUS_LOSS) Music.log("⏸ Tạm dừng · app khác giành loa trong giây lát (" + Music.focusHolder() + ")")
                else if (r == Player.PLAYBACK_SUPPRESSION_REASON_NONE) Music.log("▶ Phát tiếp · đã lấy lại loa")
                else Music.log("⏸ Tạm dừng · hệ thống (mã $r)")
            }
            override fun onPlaybackStateChanged(st: Int) {
                if (st == Player.STATE_BUFFERING && p.playWhenReady) { Music.log("⏳ Đang chờ tải · sóng yếu / mạng chậm"); Music.noteCtx("đang chờ tải") }
                else if (st == Player.STATE_READY && Music.wasBuffering()) Music.log("▶ Tải xong, phát tiếp")
                Music.setBuffering(st == Player.STATE_BUFFERING)
            }
            override fun onPlayerError(e: androidx.media3.common.PlaybackException) { Music.log("⚠ Lỗi phát · " + e.errorCodeName); Music.wdArm("lỗi phát " + e.errorCodeName)
                // 0.9.35 (#402): the phone took the decoder back for a moment — open the same station / song again right away
                if (e.errorCode == androidx.media3.common.PlaybackException.ERROR_CODE_DECODING_RESOURCES_RECLAIMED && p.mediaItemCount > 0) {
                    val now = System.currentTimeMillis(); reTries.removeAll { now - it > 120_000 }
                    if (reTries.size < 3) { reTries.add(now); wdH.postDelayed({ try { Music.log("🔁 Mở lại ngay · điện thoại vừa lấy lại bộ giải mã"); p.prepare(); p.play(); Music.wdArm(null) } catch (_: Exception) {} }, 600) }
                } }
            // 0.9.35 (#402): remember what happened just before an outside stop / play (Nhật Ký shows it)
            override fun onMediaMetadataChanged(m: androidx.media3.common.MediaMetadata) { Music.noteCtx("đổi tên bài") }
            override fun onIsLoadingChanged(l: Boolean) { }
        })
        wdLoop(p)
        val open = PendingIntent.getActivity(this, 0, Intent(this, MainActivity::class.java).addFlags(Intent.FLAG_ACTIVITY_SINGLE_TOP),
            PendingIntent.FLAG_IMMUTABLE or PendingIntent.FLAG_UPDATE_CURRENT)
        // 0.9.33 (#375): every stop / play that comes through the session is checked here — who sent it goes in Nhật Ký,
        // and a head unit that keeps sending stop / play (Sony over Bluetooth, 1–3 s apart) is ignored for 2 minutes while driving
        // 0.9.35 (#402): the 0.9.33 check let through every command that came without a sender (that is how the Sony's Bluetooth
        // buttons arrive), so nothing was stopped and nothing was written down. Now every way in — session commands and media
        // buttons — goes through one decision (decide), and a command with no sender counts as coming from outside.
        val guard = object : androidx.media3.common.ForwardingPlayer(p) {
            override fun pause() { if (decide(false, null, "")) super.pause() }
            override fun play() { if (decide(true, null, "")) super.play() }
            override fun setPlayWhenReady(playWhenReady: Boolean) { if (decide(playWhenReady, null, "")) super.setPlayWhenReady(playWhenReady) }
            override fun stop() { if (decide(false, null, "")) super.stop() }
        }
        player0 = p
        session = MediaSession.Builder(this, guard).setSessionActivity(open).setCallback(object : MediaSession.Callback {
            override fun onMediaButtonEvent(s: MediaSession, c: MediaSession.ControllerInfo, intent: Intent): Boolean {
                val ke = (if (android.os.Build.VERSION.SDK_INT >= 33) intent.getParcelableExtra(Intent.EXTRA_KEY_EVENT, android.view.KeyEvent::class.java) else @Suppress("DEPRECATION") intent.getParcelableExtra<android.view.KeyEvent>(Intent.EXTRA_KEY_EVENT)) ?: return false
                val code = ke.keyCode
                val name = when (code) { android.view.KeyEvent.KEYCODE_MEDIA_PAUSE -> "Dừng"; android.view.KeyEvent.KEYCODE_MEDIA_PLAY -> "Phát"; android.view.KeyEvent.KEYCODE_MEDIA_PLAY_PAUSE, android.view.KeyEvent.KEYCODE_HEADSETHOOK -> "Dừng/Phát"; android.view.KeyEvent.KEYCODE_MEDIA_STOP -> "Tắt"; else -> return false }
                if (ke.action != android.view.KeyEvent.ACTION_DOWN) return true
                if (ke.repeatCount > 0) return true
                val pw = p.playWhenReady
                val wantPlay = when (code) { android.view.KeyEvent.KEYCODE_MEDIA_PLAY -> true; android.view.KeyEvent.KEYCODE_MEDIA_PAUSE, android.view.KeyEvent.KEYCODE_MEDIA_STOP -> false; else -> heldPause != null || !pw }
                if (decide(wantPlay, c, "phím $name", true)) { if (wantPlay) { if (p.playbackState == Player.STATE_IDLE) p.prepare(); p.play() } else p.pause() }
                return true
            }
            // items come from Tom's Car with the address in mediaId; rebuild the playable address here
            override fun onAddMediaItems(s: MediaSession, c: MediaSession.ControllerInfo, items: MutableList<androidx.media3.common.MediaItem>) =
                com.google.common.util.concurrent.Futures.immediateFuture(items.map { it.buildUpon().setUri(it.localConfiguration?.uri ?: android.net.Uri.parse(it.mediaId)).build() }.toMutableList())
        }).build()
    }

    private val extCmds = ArrayList<Long>()
    private val reTries = ArrayList<Long>()
    private var extQuietUntil = 0L
    private var lastFrom = ""
    private var player0: ExoPlayer? = null
    private var heldPause: Runnable? = null

    /** Who sent the command we are handling now ("" = Tom's Car itself). */
    private fun sender(ci: MediaSession.ControllerInfo?): String {
        val c = ci ?: try { session?.controllerForCurrentRequest } catch (_: Exception) { null }
        val pkg = c?.packageName ?: ""
        /* 0.9.36 (#443): a session command from Tom's Car's own controller is Tom's button, however long the connection took
           (media keys are told apart in decide: they always count as outside) */
        if (c != null && pkg == Music.ownPkg()) return ""
        if (c == null && Music.ownCmdRecent()) return ""
        return when { c == null -> "đầu xe / Bluetooth (không kèm tên)"; pkg.contains("bluetooth", true) -> "đầu xe qua Bluetooth"; pkg == "android.media.session.MediaController" || pkg.isEmpty() -> "hệ thống / Bluetooth"
            pkg.startsWith("com.android.systemui") || pkg.startsWith("com.samsung") || pkg.startsWith("com.sec.") -> "hệ thống Samsung"; pkg.startsWith("com.google.android.projection") -> "Android Auto"; else -> "app khác" } + (if (pkg.isNotEmpty()) " · $pkg" else "")
    }

    /** 0.9.35 (#402): true = carry out the stop / play now. Commands from Tom's Car itself always go through. */
    private fun decide(play: Boolean, ci: MediaSession.ControllerInfo?, how: String, key: Boolean = false): Boolean {
        return try {
            /* a media key (Bluetooth / steering wheel / head unit button) never comes from Tom's Car's own screen, so it is always "outside" */
            val who0 = sender(ci).ifEmpty { if (key) "phím media (Bluetooth / đầu xe)" else "" }
            if (who0.isEmpty()) { cancelHeld(); return true }
            val who = who0 + (if (how.isNotEmpty()) " · $how" else "")
            lastFrom = who
            val now = System.currentTimeMillis()
            extCmds.removeAll { now - it > 15_000 }; extCmds.add(now)
            val ctx = Music.recentCtx().let { if (it.isEmpty()) "" else " · trước đó: $it" }
            val mode = Music.cmdExt
            val drive = Music.driving()
            /* 0.9.36 (#443): the phone's own notification / lock-screen buttons are Tom's hand too */
            val phoneUi = who0.contains("com.android.systemui")
            if (mode == "app" && !phoneUi) { cancelHeld(); Music.log("🛡 Bỏ qua lệnh " + (if (play) "phát" else "dừng") + " · $who (Cài Đặt: Chỉ nghe nút trong app)$ctx"); return false }
            /* 0.9.36 (#443): on 15/12 Tom pressed Dừng in the app and 3–20 s later the Sony sent Phát each time — after Tom's Dừng, nothing from outside starts the music */
            if (play && Music.tomPaused && !phoneUi) { cancelHeld(); Music.log("🛡 Bỏ qua lệnh phát · $who · Tom đã bấm Dừng trong app, chỉ nút Phát trong app mới mở lại$ctx"); return false }
            if (play) {
                if (heldPause != null) { cancelHeld(); Music.log("🛡 Đầu xe gửi Dừng rồi Phát lại trong vòng 4 giây → bỏ qua cả hai, nhạc không ngắt · $who$ctx"); return false }
                Music.tomPaused = false; Music.log("▶ Lệnh phát từ $who$ctx"); return true
            }
            if (mode == "never" || (mode == "drive" && drive)) { Music.log("🛡 Bỏ qua lệnh dừng · $who (Cài Đặt: " + (if (mode == "never") "Bỏ qua luôn" else "Bỏ qua khi xe chạy") + ")$ctx"); return false }
            if (mode == "auto" && drive) {
                if (extCmds.size >= 3 && now >= extQuietUntil) { extQuietUntil = now + 120_000; Music.log("🛡 Đầu xe gửi dừng/phát liên tục (" + extCmds.size + " lệnh / 15 giây) → bỏ qua lệnh dừng từ ngoài 2 phút · $who") }
                if (now < extQuietUntil) { Music.log("🛡 Bỏ qua lệnh dừng · $who$ctx"); return false }
                if (heldPause == null) {
                    Music.log("⏳ Lệnh dừng từ $who — xe đang chạy nên chờ 4 giây coi đầu xe có gửi Phát lại không$ctx")
                    val r = Runnable { heldPause = null; try { val pl = player0; if (pl != null && pl.playWhenReady) { Music.log("⏸ Dừng thật · sau 4 giây đầu xe không gửi Phát lại · $who"); pl.pause() } } catch (_: Exception) {} }
                    heldPause = r; wdH.postDelayed(r, 4000)
                }
                return false
            }
            Music.log("⏸ Lệnh dừng từ $who$ctx"); cancelHeld(); if (phoneUi) Music.tomPaused = true; true
        } catch (_: Exception) { true }
    }
    private fun cancelHeld() { heldPause?.let { wdH.removeCallbacks(it) }; heldPause = null }

    // 0.9.31 (#347): while driving, music that stopped for more than 5 s without Tom pausing it starts again (at most 3 times in 2 minutes)
    private val wdH = android.os.Handler(android.os.Looper.getMainLooper())
    private val wdTries = ArrayList<Long>()
    private var supSince = 0L
    private fun wdLoop(p: ExoPlayer) {
        wdH.postDelayed({
            try {
                val now = System.currentTimeMillis()
                val am = getSystemService(android.content.Context.AUDIO_SERVICE) as android.media.AudioManager
                val inCall = am.mode == android.media.AudioManager.MODE_IN_CALL || am.mode == android.media.AudioManager.MODE_IN_COMMUNICATION || am.mode == android.media.AudioManager.MODE_RINGTONE
                wdTries.removeAll { now - it > 120_000 }
                if (p.playWhenReady && p.playbackSuppressionReason != Player.PLAYBACK_SUPPRESSION_REASON_NONE) { if (supSince == 0L) supSince = now } else supSince = 0L
                val why = Music.wdWhy()
                val stuck = supSince > 0 && now - supSince > 15_000
                if (Music.driving() && !inCall && !Music.tomPaused && wdTries.size < 3 && p.mediaItemCount > 0 && ((why != null && !p.playWhenReady && now - Music.wdAt() > 5000) || stuck)) {
                    wdTries.add(now)
                    Music.log("🔁 Tự phát lại · nhạc tắt hơn " + (if (stuck) "15" else "5") + " giây khi đang chạy, Tom không bấm dừng (" + (if (stuck) "app khác giữ loa: " + Music.focusHolder() else why) + ")")
                    if (stuck) p.pause()
                    lastFrom = "Tom's Car tự phát lại"
                    if (p.playbackState == Player.STATE_IDLE) p.prepare()
                    p.play(); Music.wdArm(null); supSince = 0L
                }
            } catch (_: Exception) {}
            if (session != null) wdLoop(p)
        }, 2000)
    }

    override fun onGetSession(controllerInfo: MediaSession.ControllerInfo): MediaSession? = session

    override fun onTaskRemoved(rootIntent: Intent?) {
        val p = session?.player
        if (p == null || !p.playWhenReady || p.mediaItemCount == 0) stopSelf()
    }

    override fun onDestroy() {
        Music.saveLast()
        wdH.removeCallbacksAndMessages(null)
        session?.run { player.release(); release() }
        session = null
        super.onDestroy()
    }
}
