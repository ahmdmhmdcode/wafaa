(function () {
  // تاريخ البداية: 5/8/2022 (5 أغسطس 2022)
  const START_DATE = new Date(2022, 7, 5, 0, 0, 0);

  const BG_TRACK = {
    id: "bg",
    title: "Perfect — Ed Sheeran",
    subtitle: '"because we were just kids when we fell in love"',
    ytIds: ["kPhpHvnnn0Q", "2Vv-BfVoq4g"],
    startSeconds: 30,
    fallbackAudio:
      "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/c7/ba/bc/c7babc66-f598-aaa6-bcf6-307281795817/mzaf_16337361235117168274.plus.aac.p.m4a"
  };

  const SUGGESTED_TRACKS = [
    {
      id: 0,
      title: "ما تغيبش ثواني — وائل جسار",
      subtitle: "الأغنية المقترحة 01",
      ytIds: ["suoo4csd_WE"],
      startSeconds: 0,
      fallbackAudio:
        "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview115/v4/95/e5/e7/95e5e7bb-3d91-e4db-6813-12141df6b78f/mzaf_17683675075200446380.plus.aac.p.m4a"
    },
    {
      id: 1,
      title: "كل وعد (وعدتهولك هاوفيهولك ماتخافيش) — وائل جسار",
      subtitle: "الأغنية المقترحة 02",
      ytIds: ["y70feYy4MU0"],
      startSeconds: 0,
      fallbackAudio:
        "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/04/de/ce/04dece92-79d5-f76e-4a32-92b41979c29f/mzaf_4288429056558824189.plus.aac.p.m4a"
    },
    {
      id: 2,
      title: "قول بقى يا حبيبي لمين أنا لو مش ليك (مكتوبة ليك) — إليسا",
      subtitle: "الأغنية المقترحة 03",
      ytIds: ["fbK2ySlxAW4"],
      startSeconds: 0,
      fallbackAudio:
        "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/b8/3a/89/b83a890f-4588-20c9-d371-e5d96e3bfe39/mzaf_1905646864085151501.plus.aac.p.m4a"
    }
  ];

  // عناصر الواجهة
  const envelopeScreen = document.getElementById("envelope-screen");
  const openEnvelopeBtn = document.getElementById("open-envelope-btn");
  const mainExperience = document.getElementById("main-experience");
  const cassetteDevice = document.getElementById("cassette-device");
  const bgToggleBtn = document.getElementById("bg-toggle-btn");
  const bgIcon = document.getElementById("bg-icon");
  const bgEq = document.getElementById("bg-eq");
  const nowPlayingStatus = document.getElementById("now-playing-status");
  const mainPlayPause = document.getElementById("main-play-pause");
  const mainCtrlIcon = document.getElementById("main-ctrl-icon");
  const muteBtn = document.getElementById("mute-btn");
  const seekBar = document.getElementById("seek-bar");
  const timeCurrent = document.getElementById("time-current");
  const timeDuration = document.getElementById("time-duration");
  const audioStage = document.getElementById("audio-visual-stage");
  const audioStageTitle = document.getElementById("audio-stage-title");
  const audioStageSub = document.getElementById("audio-stage-sub");
  const ytHost = document.getElementById("yt-player-host");
  const playerHint = document.getElementById("player-hint");
  const fallbackAudio = document.getElementById("fallback-audio");
  const showerBtn = document.getElementById("shower-flowers-btn");
  const replayBtn = document.getElementById("replay-bloom-btn");

  const cntDays = document.getElementById("cnt-days");
  const cntHours = document.getElementById("cnt-hours");
  const cntMinutes = document.getElementById("cnt-minutes");
  const cntSeconds = document.getElementById("cnt-seconds");

  let isOpened = false;
  let activeTrack = BG_TRACK;
  let ytVariantIndex = 0;
  let isPlaying = false;
  let isMuted = false;
  let useFallbackMode = window.location.protocol === "file:";
  let ytPlayer = null;
  let ytReady = false;
  let pendingPlayAfterReady = false;
  let progressTimer = null;

  /* ===========================
     1. عداد الأيام والساعات والدقايق والثواني
     =========================== */
  function pad2(n) {
    return String(n).padStart(2, "0");
  }

  function updateLoveCounter() {
    const now = new Date();
    let diffSeconds = Math.floor((now.getTime() - START_DATE.getTime()) / 1000);
    if (diffSeconds < 0) diffSeconds = 0;

    const days = Math.floor(diffSeconds / 86400);
    const hours = Math.floor((diffSeconds % 86400) / 3600);
    const minutes = Math.floor((diffSeconds % 3600) / 60);
    const seconds = diffSeconds % 60;

    if (cntDays) cntDays.textContent = days.toLocaleString("en-US");
    if (cntHours) cntHours.textContent = pad2(hours);
    if (cntMinutes) cntMinutes.textContent = pad2(minutes);
    if (cntSeconds) cntSeconds.textContent = pad2(seconds);
  }

  updateLoveCounter();
  setInterval(updateLoveCounter, 1000);

  /* ===========================
     2. تنسيق الوقت وتحديث الواجهة
     =========================== */
  function formatTime(sec) {
    if (!Number.isFinite(sec) || sec < 0) return "0:00";
    const m = Math.floor(sec / 60);
    const s = Math.floor(sec % 60);
    return `${m}:${pad2(s)}`;
  }

  function syncUIState() {
    cassetteDevice.classList.toggle("is-playing", isPlaying);

    const isBgActive = activeTrack.id === "bg";
    bgEq.classList.toggle("playing", isPlaying && isBgActive);
    bgIcon.textContent = isPlaying && isBgActive ? "❚❚" : "▶";
    mainCtrlIcon.textContent = isPlaying ? "❚❚" : "▶";

    document.querySelectorAll(".track-item").forEach((item) => {
      const tid = Number(item.dataset.trackId);
      const isThis = activeTrack.id === tid;
      item.classList.toggle("active", isThis);
      item.classList.toggle("is-playing", isThis && isPlaying);
    });

    if (activeTrack.id === "bg") {
      nowPlayingStatus.textContent = isPlaying
        ? 'شغالة في الخلفية: Perfect — Ed Sheeran ("because we were just kids when we fell in love")'
        : "موسيقى الخلفية متوقفة مؤقتاً";
    } else {
      nowPlayingStatus.textContent = isPlaying
        ? `شغال دلوقتي على الصفحة: ${activeTrack.title}`
        : `متوقفة: ${activeTrack.title}`;
    }

    audioStageTitle.textContent = activeTrack.title;
    audioStageSub.textContent = activeTrack.subtitle;
    muteBtn.textContent = isMuted ? "🔇" : "🔊";
  }

  /* ===========================
     3. محرك تشغيل الأغاني على الصفحة نفسها
     =========================== */
  function loadYouTubeAPI() {
    if (useFallbackMode) {
      activateFallbackVisual();
      return;
    }
    if (window.YT && window.YT.Player) {
      initYTPlayer();
      return;
    }
    const tag = document.createElement("script");
    tag.src = "https://www.youtube.com/iframe_api";
    tag.async = true;
    tag.onerror = () => {
      useFallbackMode = true;
      activateFallbackVisual();
    };
    document.head.appendChild(tag);

    window.onYouTubeIframeAPIReady = initYTPlayer;
  }

  function initYTPlayer() {
    if (ytPlayer) return;
    ytPlayer = new window.YT.Player("yt-player-host", {
      height: "100%",
      width: "100%",
      videoId: BG_TRACK.ytIds[0],
      playerVars: {
        autoplay: 0,
        controls: 1,
        playsinline: 1,
        rel: 0,
        modestbranding: 1,
        start: BG_TRACK.startSeconds,
        origin: window.location.origin
      },
      events: {
        onReady: () => {
          ytReady = true;
          if (pendingPlayAfterReady) {
            pendingPlayAfterReady = false;
            playTrack(activeTrack, true);
          }
        },
        onStateChange: (event) => {
          const state = event.data;
          if (state === window.YT.PlayerState.PLAYING) {
            isPlaying = true;
            audioStage.classList.add("hidden");
            ytHost.classList.remove("hidden");
            playerHint.classList.add("hidden");
            syncUIState();
          } else if (state === window.YT.PlayerState.PAUSED) {
            isPlaying = false;
            syncUIState();
          } else if (state === window.YT.PlayerState.ENDED) {
            // إعادة مقطع أغنية الخلفية تلقائياً عند الانتهاء
            if (activeTrack.id === "bg") {
              ytPlayer.seekTo(BG_TRACK.startSeconds, true);
              ytPlayer.playVideo();
            } else {
              isPlaying = false;
              syncUIState();
            }
          }
        },
        onError: () => {
          // لو الفيديو الأول غير مسموح بالتضمين، نجرب البديل أو نشغل الصوت المباشر على الصفحة
          if (ytVariantIndex + 1 < activeTrack.ytIds.length) {
            ytVariantIndex += 1;
            ytPlayer.loadVideoById({
              videoId: activeTrack.ytIds[ytVariantIndex],
              startSeconds: activeTrack.startSeconds || 0
            });
          } else {
            switchToFallbackAudio(true);
          }
        }
      }
    });
  }

  function activateFallbackVisual() {
    ytHost.classList.add("hidden");
    audioStage.classList.remove("hidden");
    if (window.location.protocol === "file:") {
      playerHint.textContent =
        "يتم تشغيل الصوت مباشرة داخل الصفحة (لإظهار الفيديو الكامل أيضاً افتحي الموقع عبر رابط ويب أو سيرفر محلي).";
      playerHint.classList.remove("hidden");
    }
  }

  function switchToFallbackAudio(shouldPlay) {
    useFallbackMode = true;
    activateFallbackVisual();
    if (!activeTrack.fallbackAudio) return;

    if (fallbackAudio.src !== activeTrack.fallbackAudio) {
      fallbackAudio.src = activeTrack.fallbackAudio;
    }
    fallbackAudio.muted = isMuted;
    fallbackAudio.loop = activeTrack.id === "bg";

    if (shouldPlay) {
      fallbackAudio
        .play()
        .then(() => {
          isPlaying = true;
          syncUIState();
        })
        .catch(() => {
          isPlaying = false;
          syncUIState();
        });
    }
  }

  function playTrack(track, forceStart) {
    const isSameTrack = activeTrack.id === track.id;
    activeTrack = track;
    if (!isSameTrack || forceStart) {
      ytVariantIndex = 0;
    }

    if (useFallbackMode) {
      try {
        if (ytPlayer && ytReady) ytPlayer.pauseVideo();
      } catch (_) {}
      switchToFallbackAudio(true);
      syncUIState();
      return;
    }

    fallbackAudio.pause();
    audioStage.classList.add("hidden");
    ytHost.classList.remove("hidden");

    if (!ytReady || !ytPlayer) {
      pendingPlayAfterReady = true;
      syncUIState();
      return;
    }

    try {
      if (isSameTrack && !forceStart) {
        ytPlayer.playVideo();
      } else {
        ytPlayer.loadVideoById({
          videoId: track.ytIds[ytVariantIndex],
          startSeconds: track.startSeconds || 0
        });
      }
      isPlaying = true;
      syncUIState();
    } catch (_) {
      switchToFallbackAudio(true);
    }
  }

  function pauseCurrent() {
    isPlaying = false;
    if (useFallbackMode) {
      fallbackAudio.pause();
    } else if (ytPlayer && ytReady) {
      try {
        ytPlayer.pauseVideo();
      } catch (_) {}
    }
    syncUIState();
  }

  function toggleTrack(track) {
    if (activeTrack.id === track.id) {
      if (isPlaying) {
        pauseCurrent();
      } else {
        playTrack(track, false);
      }
    } else {
      // عند اختيار أغنية من القائمة، نرجع لتجربة YouTube إن كانت الصفحة على http/https
      if (window.location.protocol !== "file:") {
        useFallbackMode = false;
      }
      playTrack(track, true);
    }
  }

  // تحديث شريط التقدم كل نصف ثانية
  function startProgressLoop() {
    if (progressTimer) clearInterval(progressTimer);
    progressTimer = setInterval(() => {
      let cur = 0;
      let dur = 0;
      if (useFallbackMode) {
        cur = fallbackAudio.currentTime || 0;
        dur = fallbackAudio.duration || 0;
      } else if (ytPlayer && ytReady && typeof ytPlayer.getCurrentTime === "function") {
        cur = ytPlayer.getCurrentTime() || 0;
        dur = ytPlayer.getDuration() || 0;
      }

      if (dur > 0) {
        seekBar.max = Math.floor(dur);
        seekBar.value = Math.floor(cur);
        timeCurrent.textContent = formatTime(cur);
        timeDuration.textContent = formatTime(dur);
      }
    }, 500);
  }

  fallbackAudio.addEventListener("ended", () => {
    if (activeTrack.id !== "bg") {
      isPlaying = false;
      syncUIState();
    }
  });

  /* ===========================
     4. ربط الأزرار والأحداث
     =========================== */
  function openLetterExperience() {
    if (isOpened) return;
    isOpened = true;

    const topFlap = document.querySelector(".envelope-top-flap");
    if (topFlap) {
      topFlap.style.transform = "rotateX(175deg)";
    }

    // تشغيل أغنية Perfect من جزء "because we were just kids when we fell in love"
    playTrack(BG_TRACK, true);

    setTimeout(() => {
      envelopeScreen.classList.add("fade-out");
      window.FloralEngine.triggerFullScreenBloom(
        () => {
          mainExperience.classList.remove("hidden");
          requestAnimationFrame(() => mainExperience.classList.add("visible"));
          window.FloralEngine.startAmbientPetals();
        },
        () => {
          envelopeScreen.classList.add("hidden");
        }
      );
    }, 260);
  }

  openEnvelopeBtn.addEventListener("click", openLetterExperience);

  bgToggleBtn.addEventListener("click", () => toggleTrack(BG_TRACK));

  document.querySelectorAll(".track-item").forEach((row) => {
    const id = Number(row.dataset.trackId);
    const btn = row.querySelector(".track-play-btn");
    const track = SUGGESTED_TRACKS.find((t) => t.id === id);
    if (!track || !btn) return;

    btn.addEventListener("click", (e) => {
      e.stopPropagation();
      toggleTrack(track);
    });

    row.addEventListener("click", () => {
      toggleTrack(track);
    });
  });

  mainPlayPause.addEventListener("click", () => {
    toggleTrack(activeTrack);
  });

  muteBtn.addEventListener("click", () => {
    isMuted = !isMuted;
    if (useFallbackMode) {
      fallbackAudio.muted = isMuted;
    } else if (ytPlayer && ytReady) {
      if (isMuted) ytPlayer.mute();
      else ytPlayer.unMute();
    }
    syncUIState();
  });

  seekBar.addEventListener("input", () => {
    const target = Number(seekBar.value);
    if (useFallbackMode) {
      fallbackAudio.currentTime = target;
    } else if (ytPlayer && ytReady) {
      ytPlayer.seekTo(target, true);
    }
  });

  showerBtn.addEventListener("click", () => {
    window.FloralEngine.spawnPetalShower(45);
  });

  replayBtn.addEventListener("click", () => {
    window.FloralEngine.triggerFullScreenBloom();
  });

  /* ===========================
     5. التهيئة المبدئية
     =========================== */
  window.FloralEngine.populateCornerFlorals();
  loadYouTubeAPI();
  startProgressLoop();
  syncUIState();
})();
