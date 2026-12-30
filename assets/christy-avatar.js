/**
 * ChristyAvatarController — Zero-Flicker Dual-Video 35-Clip 4K UHD Avatar Controller
 * Supports full-screen lobby stage framing, SSE streaming (/chat/stream), instant LLM-bypass (/tap),
 * standard (/chat), MP4 fallback, reduced-motion respect, and seamless 4K anchor poster.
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

      // Seamless 4K anchor backdrop behind the dual video buffers (zero black flash before first video frame)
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
      Object.assign(bg.style, {
        position: "absolute",
        inset: "0",
        width: "100%",
        height: "100%",
        objectFit: "cover",
        objectPosition: this.objectPosition,
        opacity: "1",
        pointerEvents: "none",
      });
      this.container.appendChild(bg);

      this.videos = [0, 1].map(() => {
        const v = document.createElement("video");
        v.muted = true;
        v.playsInline = true;
        v.width = 1080;
        v.height = 1080;
        v.setAttribute("playsinline", "");
        v.setAttribute("muted", "");
        v.preload = this.reducedMotion ? "none" : "auto";
        v.poster = this.posterUrl();
        Object.assign(v.style, {
          position: "absolute",
          inset: "0",
          width: "100%",
          height: "100%",
          objectFit: "cover",
          objectPosition: this.objectPosition,
          opacity: "0",
          transition: "opacity 180ms ease-out",
          pointerEvents: "none",
        });
        this.container.appendChild(v);
        return v;
      });

      this.container.style.cursor = "pointer";
      this.container.addEventListener("click", () => {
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

    _playClip(clipId, { loop = false, onEnded = null } = {}) {
      this.currentClip = clipId;
      if (this.reducedMotion || this.mediaUnavailable) {
        if (!loop && onEnded) {
          setTimeout(onEnded, 1800);
        }
        return;
      }

      const nextIdx = 1 - this.activeIdx;
      const curV = this.videos[this.activeIdx];
      const nxtV = this.videos[nextIdx];

      nxtV.loop = loop;
      nxtV.onended = null;
      let triedMp4 = false;
      nxtV.onerror = () => {
        if (!triedMp4 && nxtV.src.endsWith(".webm")) {
          triedMp4 = true;
          nxtV.src = this.clipUrl(clipId, true);
          nxtV.load();
          nxtV.play().catch(() => {});
          return;
        }
        this.mediaUnavailable = true;
        nxtV.style.opacity = "0";
        curV.style.opacity = "0";
        if (this.onMediaError) this.onMediaError(clipId);
      };

      const startSwap = () => {
        nxtV.oncanplay = null;
        nxtV.play().catch(() => {});
        nxtV.style.opacity = "1";
        curV.style.opacity = "0";
        setTimeout(() => {
          if (this.activeIdx === nextIdx) {
            curV.pause();
          }
        }, 200);
        this.activeIdx = nextIdx;
      };

      if (!loop && onEnded) {
        nxtV.onended = () => {
          if (this.activeIdx === nextIdx) onEnded();
        };
      }

      nxtV.oncanplay = startSwap;
      nxtV.src = this.clipUrl(clipId);
      nxtV.load();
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
