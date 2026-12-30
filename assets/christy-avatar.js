/**
 * ChristyAvatarController — Anti-Blink & Anti-Ghosting Dual-Video 35-Clip 4K UHD Controller
 * - Solid underlay crossfade: oldVid stays opacity:1 (z:1) while newVid fades 0->1 (z:2, 110ms)
 *   ONLY AFTER newVid.play() + requestVideoFrameCallback / currentTime > 0 confirms a real rendered frame.
 * - After 140ms solid cover, oldVid pauses and resets to opacity:0, z:0; newVid drops to z:1.
 * - isTransitioning lock + pending state queue + >=800ms cooldown on tap & listening to prevent double-ghosting.
 * - Identical inset:0, 100%x100%, object-fit:cover geometry across poster <img>, vidA, and vidB.
 */
(function (root, factory) {
  if (typeof module === "object" && module.exports) {
    module.exports = factory();
  } else {
    root.ChristyAvatarController = factory();
  }
})(typeof globalThis !== "undefined" ? globalThis : this, function () {
  const DEFAULT_CDN_BASE =
    "https://alcsta48-christy-avatar-chat.hf.space/avatar";

  const FADE_DURATION_MS = 110; // Fast 100-120ms crossfade prevents double-head ghosting
  const CLEANUP_DELAY_MS = 140; // Solidly covered before pausing & hiding oldVid
  const TAP_COOLDOWN_MS = 800;
  const LISTENING_COOLDOWN_MS = 800;

  const STATE_CLIPS = {
    idle: [
      "01_idle_calm",
      "02_idle_warm",
      "03_idle_sway",
      "04_idle_breathe_deep",
      "05_idle_attentive",
    ],
    thinking: ["12_think_tilt", "13_think_lookup", "31_hand_chin_think"],
    listening: ["14_listen_nod", "15_listen_lean"],
    bored: [
      "16_bored_look_lr",
      "17_bored_sigh",
      "18_bored_sway_hum",
      "19_bored_stare",
      "35_hand_sway_look",
    ],
    afk: ["20_afk_sleepy"],
    yap: [
      "06_yap_normal",
      "07_yap_excited",
      "08_yap_explain",
      "09_yap_soft",
      "10_yap_teasing",
      "11_yap_serious",
    ],
    react: [
      "21_react_happy",
      "22_react_laugh",
      "23_react_shy",
      "24_react_surprised",
      "25_react_pout",
      "26_react_sad",
      "27_tap_startle",
      "28_tap_smile",
      "29_greet_hello",
      "30_greet_bye",
      "32_hand_cheek_cute",
      "33_hand_wave_hello",
      "34_hand_mouth_laugh",
    ],
  };

  function detectWebmSupport() {
    if (typeof document === "undefined") return true;
    const v = document.createElement("video");
    return Boolean(v.canPlayType && v.canPlayType('video/webm; codecs="vp9"'));
  }

  function pickRandom(arr, avoid) {
    if (arr.length <= 1) return arr[0];
    const pool = arr.filter((x) => x !== avoid);
    return pool[Math.floor(Math.random() * pool.length)];
  }

  function applyIdenticalLayerStyle(el, objectPosition, zIndex, opacity) {
    el.classList.add("avatar-layer-media");
    Object.assign(el.style, {
      position: "absolute",
      inset: "0",
      width: "100%",
      height: "100%",
      display: "block",
      margin: "0",
      padding: "0",
      border: "0",
      transform: "none",
      objectFit: "cover",
      objectPosition: objectPosition,
      zIndex: String(zIndex),
      opacity: String(opacity),
      pointerEvents: "none",
      willChange: "opacity",
    });
  }

  async function waitForRenderedFrame(video) {
    try {
      await video.play();
    } catch {
      // Ignore autoplay promise rejection if muted/blocked; proceed safely
    }

    if (typeof video.requestVideoFrameCallback === "function") {
      await new Promise((resolve) => {
        let done = false;
        const finish = () => {
          if (!done) {
            done = true;
            resolve();
          }
        };
        const guard = setTimeout(finish, 220);
        video.requestVideoFrameCallback(() => {
          clearTimeout(guard);
          finish();
        });
      });
      return;
    }

    // Fallback when requestVideoFrameCallback is unavailable: wait until currentTime > 0
    await new Promise((resolve) => {
      const startedAt = performance.now();
      const poll = () => {
        if (video.currentTime > 0 || performance.now() - startedAt > 220) {
          resolve();
        } else {
          requestAnimationFrame(poll);
        }
      };
      requestAnimationFrame(poll);
    });
  }

  class ChristyAvatarController {
    constructor(container, opts = {}) {
      this.container = container;
      this.apiBase = (opts.apiBase || "").replace(/\/$/, "");
      this.cdnBase = (opts.cdnBase || (this.apiBase ? `${this.apiBase}/avatar` : DEFAULT_CDN_BASE)).replace(/\/$/, "");
      this.fallbackPoster = opts.fallbackPoster || "";
      this.objectPosition = opts.objectPosition || "center 16%";
      this.preferWebm = opts.preferWebm !== undefined ? opts.preferWebm : detectWebmSupport();
      this.boredAfterMs = opts.boredAfterMs ?? 25000;
      this.afkAfterMs = opts.afkAfterMs ?? 60000;
      this.onStateChange = opts.onStateChange || (() => {});
      this.onTap = opts.onTap || null;
      this.onMediaError = opts.onMediaError || null;

      this.state = "idle";
      this.currentClip = null;
      this.activeIdx = 0;
      this._hasActiveVideo = false;
      this.isTransitioning = false;
      this._pendingPlay = null;
      this._playToken = 0;
      this._cleanupTimer = null;

      this._lastTapAt = 0;
      this._lastTapApiAt = 0;
      this._lastListeningAt = 0;

      this.boredTimer = null;
      this.afkTimer = null;
      this.yapStopTimer = null;
      this.isBusy = false;
      this.mediaUnavailable = false;
      this.reducedMotion =
        typeof window !== "undefined" &&
        window.matchMedia &&
        window.matchMedia("(prefers-reduced-motion: reduce)").matches;

      this._mountVideos();
      if (!this.reducedMotion) {
        this._preloadCore();
      }
      this.setState("idle");
      this._resetInactivityTimers();
    }

    clipUrl(clipId, forceMp4 = false) {
      const ext = !forceMp4 && this.preferWebm ? "webm" : "mp4";
      return `${this.cdnBase}/clips/${clipId}.${ext}`;
    }

    posterUrl() {
      return `${this.cdnBase}/qc_anchor_frame.jpg`;
    }

    _mountVideos() {
      this.container.style.position = "relative";
      this.container.style.overflow = "hidden";
      this.container.textContent = "";

      // Poster <img> at z-index:0 with 100% identical geometry to vidA & vidB
      const bg = document.createElement("img");
      bg.src = this.posterUrl();
      bg.alt = "Angelina Christy";
      bg.width = 1080;
      bg.height = 1080;
      bg.decoding = "async";
      bg.fetchPriority = "high";
      bg.onerror = () => {
        if (this.fallbackPoster && bg.src !== this.fallbackPoster) {
          bg.src = this.fallbackPoster;
        }
      };
      applyIdenticalLayerStyle(bg, this.objectPosition, 0, 1);
      this.container.appendChild(bg);
      this.posterEl = bg;

      // vidA & vidB double buffers with 100% identical dimensions, inset:0, and object-fit:cover
      this.videos = [0, 1].map((idx) => {
        const v = document.createElement("video");
        v.dataset.buffer = idx === 0 ? "vidA" : "vidB";
        v.muted = true;
        v.playsInline = true;
        v.width = 1080;
        v.height = 1080;
        v.setAttribute("playsinline", "");
        v.setAttribute("muted", "");
        v.preload = this.reducedMotion ? "none" : "auto";
        applyIdenticalLayerStyle(v, this.objectPosition, 0, 0);
        this.container.appendChild(v);
        return v;
      });

      this.container.style.cursor = "pointer";
      this.container.addEventListener("click", () => {
        const now = Date.now();
        if (now - this._lastTapAt < TAP_COOLDOWN_MS) return;
        this._lastTapAt = now;
        this._resetInactivityTimers();
        if (this.onTap) {
          this.onTap();
        }
      });
    }

    _preloadCore() {
      ["01_idle_calm", "12_think_tilt", "06_yap_normal"].forEach((cid) => {
        const link = document.createElement("link");
        link.rel = "preload";
        link.as = "fetch";
        link.crossOrigin = "anonymous";
        link.href = this.clipUrl(cid);
        document.head.appendChild(link);
      });
    }

    _flushPending() {
      if (!this._pendingPlay) return;
      const next = this._pendingPlay;
      this._pendingPlay = null;
      this._playClip(next.clipId, { loop: next.loop, onEnded: next.onEnded });
    }

    _playClip(clipId, { loop = false, onEnded = null } = {}) {
      if (this.reducedMotion || this.mediaUnavailable) {
        this.currentClip = clipId;
        if (!loop && onEnded) {
          setTimeout(onEnded, 1800);
        }
        return;
      }

      // Queue latest target if currently mid-transition (anti-ghosting lock)
      if (this.isTransitioning) {
        this._pendingPlay = { clipId, loop, onEnded };
        return;
      }

      // Avoid pointless reload/fade if the exact same clip is already live on screen
      if (this._hasActiveVideo && this.currentClip === clipId) {
        const curVid = this.videos[this.activeIdx];
        curVid.loop = loop;
        curVid.onended = !loop && onEnded ? () => onEnded() : null;
        if (curVid.paused) curVid.play().catch(() => {});
        return;
      }

      this.isTransitioning = true;
      const token = ++this._playToken;
      const oldIdx = this.activeIdx;
      const newIdx = 1 - oldIdx;
      const oldVid = this.videos[oldIdx];
      const newVid = this.videos[newIdx];

      // Step A: Keep oldVid SOLID at opacity:1 on z-index:1 (NEVER drop oldVid opacity simultaneously!)
      if (this._hasActiveVideo) {
        oldVid.style.transition = "none";
        oldVid.style.zIndex = "1";
        oldVid.style.opacity = "1";
      }

      // Step B: Place newVid ON TOP (z-index:2) hidden at opacity:0 before loading
      newVid.pause();
      newVid.onended = null;
      newVid.onloadeddata = null;
      newVid.oncanplay = null;
      newVid.onerror = null;
      newVid.loop = loop;
      newVid.style.transition = "none";
      newVid.style.zIndex = "2";
      newVid.style.opacity = "0";

      let triedMp4 = false;
      let startedSwap = false;

      const abortTransition = () => {
        if (token !== this._playToken) return;
        this.isTransitioning = false;
        this._flushPending();
      };

      const performSolidSwap = async () => {
        if (startedSwap || token !== this._playToken) return;
        startedSwap = true;
        newVid.oncanplay = null;
        newVid.onloadeddata = null;

        // Step C: Wait until newVid genuinely renders a frame (play + rVFC or currentTime > 0)
        await waitForRenderedFrame(newVid);
        if (token !== this._playToken) return;

        // Step D: Fast 110ms fade-in of newVid ON TOP of solid oldVid
        void newVid.offsetWidth; // Force style commit at opacity:0 before animating
        newVid.style.transition = `opacity ${FADE_DURATION_MS}ms ease-out`;
        newVid.style.opacity = "1";
        this.currentClip = clipId;

        if (!loop && onEnded) {
          newVid.onended = () => {
            if (this.activeIdx === newIdx) onEnded();
          };
        }

        // Step E: After 140ms (newVid is 100% solid opaque), pause & reset oldVid
        clearTimeout(this._cleanupTimer);
        this._cleanupTimer = setTimeout(() => {
          if (token !== this._playToken) return;
          oldVid.pause();
          oldVid.onended = null;
          oldVid.style.transition = "none";
          oldVid.style.opacity = "0";
          oldVid.style.zIndex = "0";

          newVid.style.transition = "none";
          newVid.style.zIndex = "1";
          newVid.style.opacity = "1";

          this.activeIdx = newIdx;
          this._hasActiveVideo = true;
          this.isTransitioning = false;
          this._flushPending();
        }, CLEANUP_DELAY_MS);
      };

      newVid.onerror = () => {
        if (token !== this._playToken) return;
        if (!triedMp4 && newVid.src.endsWith(".webm")) {
          triedMp4 = true;
          newVid.src = this.clipUrl(clipId, true);
          newVid.load();
          return;
        }
        this.mediaUnavailable = true;
        newVid.style.opacity = "0";
        newVid.style.zIndex = "0";
        if (this.onMediaError) this.onMediaError(clipId);
        abortTransition();
      };

      newVid.onloadeddata = performSolidSwap;
      newVid.oncanplay = performSolidSwap;
      newVid.src = this.clipUrl(clipId);
      newVid.load();
    }

    _clearTimers() {
      clearTimeout(this.boredTimer);
      clearTimeout(this.afkTimer);
      clearTimeout(this.yapStopTimer);
    }

    _resetInactivityTimers() {
      clearTimeout(this.boredTimer);
      clearTimeout(this.afkTimer);
      if (this.isBusy) return;
      this.boredTimer = setTimeout(() => {
        if (!this.isBusy && this.state === "idle") {
          this.setState("bored");
        }
      }, this.boredAfterMs);
      this.afkTimer = setTimeout(() => {
        if (!this.isBusy && (this.state === "idle" || this.state === "bored")) {
          this.setState("afk");
        }
      }, this.afkAfterMs);
    }

    setState(newState) {
      if (!STATE_CLIPS[newState]) return;

      // Enforce 800ms cooldown for listening transitions to stop rapid typing thrash
      if (newState === "listening") {
        const now = Date.now();
        if (this.state === "listening" || now - this._lastListeningAt < LISTENING_COOLDOWN_MS) {
          return;
        }
        this._lastListeningAt = now;
      }

      this.state = newState;

      if (newState === "idle") {
        this.isBusy = false;
        const nextIdle = pickRandom(STATE_CLIPS.idle, this.currentClip);
        this.onStateChange(newState, nextIdle);
        this._playClip(nextIdle, {
          loop: false,
          onEnded: () => {
            if (this.state === "idle" && !this.isBusy) this.setState("idle");
          },
        });
        this._resetInactivityTimers();
      } else if (newState === "listening") {
        this._clearTimers();
        const cid = pickRandom(STATE_CLIPS.listening, this.currentClip);
        this.onStateChange(newState, cid);
        this._playClip(cid, { loop: true });
      } else if (newState === "thinking") {
        this.isBusy = true;
        this._clearTimers();
        const cid = pickRandom(STATE_CLIPS.thinking, this.currentClip);
        this.onStateChange(newState, cid);
        this._playClip(cid, { loop: true });
      } else if (newState === "bored") {
        const cid = pickRandom(STATE_CLIPS.bored, this.currentClip);
        this.onStateChange(newState, cid);
        this._playClip(cid, {
          loop: false,
          onEnded: () => {
            if (this.state === "bored" && !this.isBusy) this.setState("idle");
          },
        });
      } else if (newState === "afk") {
        this.onStateChange(newState, "20_afk_sleepy");
        this._playClip("20_afk_sleepy", { loop: true });
      }
    }

    onUserTyping(isTyping) {
      if (this.isBusy) return;
      if (isTyping && this.state !== "listening") {
        this.setState("listening");
      } else if (!isTyping && this.state === "listening") {
        if (Date.now() - this._lastListeningAt < LISTENING_COOLDOWN_MS) return;
        this.setState("idle");
      }
    }

    playResponse(res, durationMs) {
      this.isBusy = true;
      this._clearTimers();
      const yapClip = STATE_CLIPS.yap.includes(res.yap) ? res.yap : "06_yap_normal";
      const reactClip = STATE_CLIPS.react.includes(res.react) ? res.react : "none";
      const estMs = durationMs || Math.min(9000, Math.max(2400, (res.reply || "").length * 48));

      this.state = "yap";
      this.onStateChange("yap", yapClip);
      this._playClip(yapClip, { loop: true });

      this.yapStopTimer = setTimeout(() => {
        if (reactClip !== "none") {
          this.state = "react";
          this.onStateChange("react", reactClip);
          this._playClip(reactClip, {
            loop: false,
            onEnded: () => this.setState("idle"),
          });
        } else {
          this.setState("idle");
        }
      }, estMs);
    }

    async tap(note = "") {
      const now = Date.now();
      if (now - this._lastTapApiAt < TAP_COOLDOWN_MS) return null;
      this._lastTapApiAt = now;
      const r = await fetch(`${this.apiBase}/tap`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ note }),
      });
      if (!r.ok) throw new Error(`HTTP ${r.status}`);
      const data = await r.json();
      this.playResponse(data, 2600);
      return data;
    }

    async sendChat(message, history = []) {
      this.setState("thinking");
      try {
        const r = await fetch(`${this.apiBase}/chat`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ message, history, use_rag: true }),
        });
        if (!r.ok) throw new Error(`HTTP ${r.status}`);
        const data = await r.json();
        this.playResponse(data);
        return data;
      } catch (err) {
        this.setState("idle");
        throw err;
      }
    }

    async sendChatStream(message, history = [], callbacks = {}) {
      const onStatus = callbacks.onStatus || (() => {});
      const onDelta = callbacks.onDelta || (() => {});
      this.setState("thinking");
      try {
        const r = await fetch(`${this.apiBase}/chat/stream`, {
          method: "POST",
          headers: { "Content-Type": "application/json", Accept: "text/event-stream" },
          body: JSON.stringify({ message, history, use_rag: true }),
        });
        if (!r.ok || !r.body) {
          return await this.sendChat(message, history);
        }

        const reader = r.body.getReader();
        const decoder = new TextDecoder("utf-8");
        let buf = "";
        let finalData = null;
        let startedYapping = false;

        while (true) {
          const { done, value } = await reader.read();
          if (done) break;
          buf += decoder.decode(value, { stream: true });
          const frames = buf.split("\n\n");
          buf = frames.pop() || "";

          for (const frame of frames) {
            let evName = "message";
            let dataStr = "";
            for (const line of frame.split("\n")) {
              if (line.startsWith("event:")) evName = line.slice(6).trim();
              else if (line.startsWith("data:")) dataStr += line.slice(5).trim();
            }
            if (!dataStr) continue;
            let parsed;
            try {
              parsed = JSON.parse(dataStr);
            } catch {
              continue;
            }
            if (evName === "status") {
              onStatus(parsed);
            } else if (evName === "delta") {
              if (!startedYapping && parsed.reply_so_far) {
                startedYapping = true;
                this.state = "yap";
                this.onStateChange("yap", "06_yap_normal");
                this._playClip("06_yap_normal", { loop: true });
              }
              onDelta(parsed.delta || "", parsed.reply_so_far || "");
            } else if (evName === "done") {
              finalData = parsed;
            } else if (evName === "error") {
              throw new Error(parsed.detail || "Stream error");
            }
          }
        }

        if (!finalData) throw new Error("Empty SSE stream response");
        this.playResponse(finalData);
        return finalData;
      } catch (err) {
        this.setState("idle");
        throw err;
      }
    }
  }

  ChristyAvatarController.STATE_CLIPS = STATE_CLIPS;
  ChristyAvatarController.DEFAULT_CDN_BASE = DEFAULT_CDN_BASE;
  return ChristyAvatarController;
});
