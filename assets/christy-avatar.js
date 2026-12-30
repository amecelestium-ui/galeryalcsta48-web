/**
 * ChristyAvatarController v5.0 — Zero-Stutter 720p H.264 + Persistent Local Device Vault
 * - Plays lightweight 720x720 24fps H.264 MP4 clips (hardware-decoded on all phones & laptops).
 * - Persistent Local Device Vault (Cache Storage API + IndexedDB fallback + RAM Blob URLs):
 *   download once, store locally on the user's phone/PC forever -> 0 KB repeat quota, 0 network stutter.
 * - GPU-accelerated layers (`will-change: opacity; transform: translateZ(0)`) with identical inset:0 / object-fit:cover geometry.
 * - Solid underlay crossfade (oldVid stays opacity:1 z:1 while newVid renders frame via rVFC & fades 0->1 in 110ms).
 * - Anchor-Pose Deferred Transitions: non-urgent ambient transitions (idle -> idle / bored / afk / listening)
 *   wait for the active clip's `onended` so every cut meets cleanly at Frame End == Frame 1.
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

  const VAULT_CACHE_NAME = "christy-avatar-720p-v1";
  const IDB_NAME = "christy_avatar_vault_v1";
  const IDB_STORE = "clips";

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

  const ALL_CLIPS = Array.from(
    new Set([
      ...STATE_CLIPS.idle,
      ...STATE_CLIPS.thinking,
      ...STATE_CLIPS.listening,
      ...STATE_CLIPS.bored,
      ...STATE_CLIPS.afk,
      ...STATE_CLIPS.yap,
      ...STATE_CLIPS.react,
    ]),
  );

  const CORE_PREFETCH_CLIPS = [
    "01_idle_calm",
    "02_idle_warm",
    "06_yap_normal",
    "12_think_tilt",
    "27_tap_startle",
    "28_tap_smile",
  ];

  function pickRandom(arr, avoid) {
    if (arr.length <= 1) return arr[0];
    const pool = arr.filter((x) => x !== avoid);
    return pool[Math.floor(Math.random() * pool.length)];
  }

  function applyIdenticalLayerStyle(el, objectPosition, zIndex, opacity, isVideo) {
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
      objectFit: "cover",
      objectPosition: objectPosition,
      zIndex: String(zIndex),
      opacity: String(opacity),
      pointerEvents: "none",
      willChange: "opacity",
      transform: isVideo ? "translateZ(0)" : "none",
      backfaceVisibility: isVideo ? "hidden" : "visible",
    });
  }

  async function waitForRenderedFrame(video) {
    try {
      await video.play();
    } catch {
      // Ignore autoplay restriction if muted/blocked; proceed safely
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
        const guard = setTimeout(finish, 240);
        video.requestVideoFrameCallback(() => {
          clearTimeout(guard);
          finish();
        });
      });
      return;
    }

    await new Promise((resolve) => {
      const startedAt = performance.now();
      const poll = () => {
        if (video.currentTime > 0 || performance.now() - startedAt > 240) {
          resolve();
        } else {
          requestAnimationFrame(poll);
        }
      };
      requestAnimationFrame(poll);
    });
  }

  /**
   * Persistent device storage (Cache Storage API + IndexedDB fallback + RAM Blob URL pool)
   * Download each 720p clip ONCE -> saved locally on user's phone/PC -> 0 KB future data usage!
   */
  class LocalMediaVault {
    constructor() {
      this._blobUrls = new Map(); // key -> blob:... URL in RAM
      this._inflight = new Map(); // key -> Promise<string>
      this._idbPromise = null;
      this._hasCacheApi =
        typeof window !== "undefined" &&
        "caches" in window &&
        typeof window.caches.open === "function";

      if (
        typeof navigator !== "undefined" &&
        navigator.storage &&
        typeof navigator.storage.persist === "function"
      ) {
        navigator.storage.persist().catch(() => {});
      }
    }

    _cacheKey(clipId) {
      return `https://christy-local-vault.internal/720p/${clipId}.mp4`;
    }

    _openIdb() {
      if (this._idbPromise) return this._idbPromise;
      if (typeof indexedDB === "undefined") return Promise.resolve(null);
      this._idbPromise = new Promise((resolve) => {
        try {
          const req = indexedDB.open(IDB_NAME, 1);
          req.onupgradeneeded = () => {
            const db = req.result;
            if (!db.objectStoreNames.contains(IDB_STORE)) {
              db.createObjectStore(IDB_STORE);
            }
          };
          req.onsuccess = () => resolve(req.result);
          req.onerror = () => resolve(null);
        } catch {
          resolve(null);
        }
      });
      return this._idbPromise;
    }

    async _readBlobFromDevice(clipId) {
      if (this._hasCacheApi) {
        try {
          const cache = await caches.open(VAULT_CACHE_NAME);
          const match = await cache.match(this._cacheKey(clipId));
          if (match && match.ok) {
            const blob = await match.blob();
            if (blob && blob.size > 4096) return blob;
          }
        } catch {
          // Fall through to IndexedDB
        }
      }

      const db = await this._openIdb();
      if (!db) return null;
      return await new Promise((resolve) => {
        try {
          const tx = db.transaction(IDB_STORE, "readonly");
          const req = tx.objectStore(IDB_STORE).get(clipId);
          req.onsuccess = () => {
            const val = req.result;
            resolve(val instanceof Blob && val.size > 4096 ? val : null);
          };
          req.onerror = () => resolve(null);
        } catch {
          resolve(null);
        }
      });
    }

    async _writeBlobToDevice(clipId, blob) {
      if (!blob || blob.size < 4096) return;
      if (this._hasCacheApi) {
        try {
          const cache = await caches.open(VAULT_CACHE_NAME);
          const resp = new Response(blob, {
            status: 200,
            headers: {
              "Content-Type": blob.type || "video/mp4",
              "Content-Length": String(blob.size),
              "X-Christy-Size": String(blob.size),
            },
          });
          await cache.put(this._cacheKey(clipId), resp);
          return;
        } catch {
          // Fall through to IndexedDB
        }
      }

      const db = await this._openIdb();
      if (!db) return;
      await new Promise((resolve) => {
        try {
          const tx = db.transaction(IDB_STORE, "readwrite");
          tx.objectStore(IDB_STORE).put(blob, clipId);
          tx.oncomplete = () => resolve();
          tx.onerror = () => resolve();
        } catch {
          resolve();
        }
      });
    }

    async getBlobUrl(clipId, candidateUrls) {
      // Tier 1: RAM Blob URL (0ms, zero I/O)
      const inRam = this._blobUrls.get(clipId);
      if (inRam) return inRam;

      // Deduplicate concurrent fetches for the same clip
      if (this._inflight.has(clipId)) {
        return this._inflight.get(clipId);
      }

      const task = (async () => {
        try {
          // Tier 2: Persistent local device storage (0 KB internet quota!)
          const localBlob = await this._readBlobFromDevice(clipId);
          if (localBlob) {
            const url = URL.createObjectURL(localBlob);
            this._blobUrls.set(clipId, url);
            return url;
          }

          // Tier 3: First-time network download (720p H.264 ~150-350 KB), then save locally forever
          let lastErr = null;
          for (const candidate of candidateUrls) {
            if (!candidate) continue;
            try {
              const res = await fetch(candidate, { credentials: "omit" });
              if (!res.ok) {
                lastErr = new Error(`HTTP ${res.status}`);
                continue;
              }
              const blob = await res.blob();
              if (!blob || blob.size < 4096) {
                lastErr = new Error("Empty video blob");
                continue;
              }
              // Persist to local device storage asynchronously-safe
              await this._writeBlobToDevice(clipId, blob);
              const url = URL.createObjectURL(blob);
              this._blobUrls.set(clipId, url);
              return url;
            } catch (err) {
              lastErr = err;
            }
          }
          throw lastErr || new Error(`Failed to fetch ${clipId}`);
        } finally {
          this._inflight.delete(clipId);
        }
      })();

      this._inflight.set(clipId, task);
      return task;
    }

    async getStats(totalList) {
      let cachedCount = 0;
      let totalBytes = 0;

      if (this._hasCacheApi) {
        try {
          const cache = await caches.open(VAULT_CACHE_NAME);
          const keys = await cache.keys();
          cachedCount = keys.length;
          for (const req of keys) {
            const resp = await cache.match(req);
            if (resp) {
              const cl = Number(resp.headers.get("X-Christy-Size") || resp.headers.get("Content-Length") || 0);
              if (cl > 0) {
                totalBytes += cl;
              } else {
                const b = await resp.blob();
                totalBytes += b.size;
              }
            }
          }
          return { cachedCount, totalCount: totalList.length, totalBytes };
        } catch {
          // Fall through
        }
      }

      const db = await this._openIdb();
      if (db) {
        return await new Promise((resolve) => {
          try {
            const tx = db.transaction(IDB_STORE, "readonly");
            const store = tx.objectStore(IDB_STORE);
            const req = store.getAll();
            req.onsuccess = () => {
              const items = req.result || [];
              let bytes = 0;
              items.forEach((b) => {
                if (b && b.size) bytes += b.size;
              });
              resolve({ cachedCount: items.length, totalCount: totalList.length, totalBytes: bytes });
            };
            req.onerror = () => resolve({ cachedCount: this._blobUrls.size, totalCount: totalList.length, totalBytes: 0 });
          } catch {
            resolve({ cachedCount: this._blobUrls.size, totalCount: totalList.length, totalBytes: 0 });
          }
        });
      }

      return { cachedCount: this._blobUrls.size, totalCount: totalList.length, totalBytes: 0 };
    }

    async clearAll() {
      if (this._hasCacheApi) {
        try {
          await caches.delete(VAULT_CACHE_NAME);
        } catch {}
      }
      const db = await this._openIdb();
      if (db) {
        await new Promise((resolve) => {
          try {
            const tx = db.transaction(IDB_STORE, "readwrite");
            tx.objectStore(IDB_STORE).clear();
            tx.oncomplete = () => resolve();
            tx.onerror = () => resolve();
          } catch {
            resolve();
          }
        });
      }
      for (const url of this._blobUrls.values()) {
        try {
          URL.revokeObjectURL(url);
        } catch {}
      }
      this._blobUrls.clear();
    }
  }

  class ChristyAvatarController {
    constructor(container, opts = {}) {
      this.container = container;
      this.apiBase = (opts.apiBase || "").replace(/\/$/, "");
      this.cdnBase = (
        opts.cdnBase || (this.apiBase ? `${this.apiBase}/avatar` : DEFAULT_CDN_BASE)
      ).replace(/\/$/, "");
      // Optional same-origin 720p pack base (e.g., "assets/avatar-720p" on galeryalcsta48.site)
      this.localClipsBase = (opts.localClipsBase || "").replace(/\/$/, "");
      this.localPosterUrl = opts.localPosterUrl || "";
      this.fallbackPoster = opts.fallbackPoster || "";
      this.objectPosition = opts.objectPosition || "center 16%";
      this.boredAfterMs = opts.boredAfterMs ?? 25000;
      this.afkAfterMs = opts.afkAfterMs ?? 60000;
      this.onStateChange = opts.onStateChange || (() => {});
      this.onTap = opts.onTap || null;
      this.onMediaError = opts.onMediaError || null;
      this.onCacheUpdate = opts.onCacheUpdate || null;

      this.vault = new LocalMediaVault();

      this.state = "idle";
      this.currentClip = null;
      this.activeIdx = 0;
      this._hasActiveVideo = false;
      this.isTransitioning = false;
      this._pendingPlay = null;
      this._deferredSwap = null;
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
      this._bindVisibilityGuard();
      this.setState("idle", { urgent: true });
      this._resetInactivityTimers();

      if (!this.reducedMotion) {
        this._warmCoreClipsInBackground();
      }
    }

    /** Candidate 720p H.264 URLs in priority order (same-origin 720p -> HF 720p FFmpeg cache -> original MP4) */
    clipCandidates(clipId) {
      const list = [];
      if (this.localClipsBase) {
        list.push(`${this.localClipsBase}/${clipId}.mp4`);
      }
      if (this.cdnBase) {
        list.push(`${this.cdnBase}/clips-720p/${clipId}.mp4`);
        list.push(`${this.cdnBase}/clips/${clipId}.mp4`);
      }
      return list;
    }

    posterUrl() {
      if (this.localPosterUrl) return this.localPosterUrl;
      if (this.localClipsBase) return `${this.localClipsBase}/poster-720p.jpg`;
      return `${this.cdnBase}/poster-720p.jpg`;
    }

    _mountVideos() {
      this.container.style.position = "relative";
      this.container.style.overflow = "hidden";
      this.container.textContent = "";

      // Poster <img> at z-index:0 with 100% identical geometry to vidA & vidB
      const bg = document.createElement("img");
      bg.src = this.posterUrl();
      bg.alt = "Angelina Christy";
      bg.width = 720;
      bg.height = 720;
      bg.decoding = "async";
      bg.fetchPriority = "high";
      let posterFallbacks = [
        `${this.cdnBase}/poster-720p.jpg`,
        `${this.cdnBase}/qc_anchor_frame.jpg`,
        this.fallbackPoster,
      ].filter(Boolean);
      bg.onerror = () => {
        const next = posterFallbacks.shift();
        if (next && bg.src !== next) {
          bg.src = next;
        }
      };
      applyIdenticalLayerStyle(bg, this.objectPosition, 0, 1, false);
      this.container.appendChild(bg);
      this.posterEl = bg;

      // vidA & vidB double buffers: 100% identical geometry + GPU layer promotion
      this.videos = [0, 1].map((idx) => {
        const v = document.createElement("video");
        v.dataset.buffer = idx === 0 ? "vidA" : "vidB";
        v.muted = true;
        v.playsInline = true;
        v.disableRemotePlayback = true;
        v.width = 720;
        v.height = 720;
        v.setAttribute("playsinline", "");
        v.setAttribute("webkit-playsinline", "");
        v.setAttribute("muted", "");
        v.preload = "auto";
        applyIdenticalLayerStyle(v, this.objectPosition, 0, 0, true);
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

    _bindVisibilityGuard() {
      if (typeof document === "undefined") return;
      document.addEventListener("visibilitychange", () => {
        if (!this._hasActiveVideo) return;
        const activeVid = this.videos[this.activeIdx];
        if (!activeVid) return;
        if (document.hidden) {
          activeVid.pause();
        } else if (!this.reducedMotion) {
          activeVid.play().catch(() => {});
        }
      });
    }

    _warmCoreClipsInBackground() {
      // Respect mobile Data Saver mode: only save clips lazily as they play
      const conn = typeof navigator !== "undefined" ? navigator.connection : null;
      if (conn && conn.saveData) return;

      const schedule = (fn) => {
        if (typeof requestIdleCallback === "function") {
          requestIdleCallback(fn, { timeout: 3000 });
        } else {
          setTimeout(fn, 1600);
        }
      };

      schedule(async () => {
        for (const cid of CORE_PREFETCH_CLIPS) {
          if (this.mediaUnavailable) break;
          try {
            await this.vault.getBlobUrl(cid, this.clipCandidates(cid));
            if (this.onCacheUpdate) this.onCacheUpdate();
          } catch {
            // Non-fatal
          }
          await new Promise((r) => setTimeout(r, 350));
        }
      });
    }

    async getCacheStats() {
      return await this.vault.getStats(ALL_CLIPS);
    }

    async cacheAllClips(onProgress) {
      let done = 0;
      const total = ALL_CLIPS.length;
      const queue = [...ALL_CLIPS];
      const workers = [0, 1].map(async () => {
        while (queue.length > 0) {
          const cid = queue.shift();
          try {
            await this.vault.getBlobUrl(cid, this.clipCandidates(cid));
          } catch {
            // Keep going
          }
          done += 1;
          if (onProgress) onProgress(done, total, cid);
        }
      });
      await Promise.all(workers);
      if (this.onCacheUpdate) this.onCacheUpdate();
      return await this.getCacheStats();
    }

    async clearLocalCache() {
      await this.vault.clearAll();
      if (this.onCacheUpdate) this.onCacheUpdate();
      return await this.getCacheStats();
    }

    _flushPending() {
      if (!this._pendingPlay) return;
      const next = this._pendingPlay;
      this._pendingPlay = null;
      this._playClip(next.clipId, {
        loop: next.loop,
        onEnded: next.onEnded,
        waitForEnd: next.waitForEnd,
      });
    }

    _scheduleAfterCurrentEnds(clipId, { loop = false, onEnded = null } = {}) {
      const curVid = this.videos[this.activeIdx];
      if (!curVid || curVid.paused || curVid.ended) {
        this._deferredSwap = null;
        this._playClip(clipId, { loop, onEnded, waitForEnd: false });
        return;
      }

      // Pre-warm target clip into local vault / RAM Blob URL BEFORE current clip ends (0ms cut!)
      this.vault.getBlobUrl(clipId, this.clipCandidates(clipId)).catch(() => {});

      // Ensure the active clip finishes at its final Anchor Pose frame (Frame End == Frame 1)
      curVid.loop = false;
      this._deferredSwap = { clipId, loop, onEnded };
      curVid.onended = () => {
        const job = this._deferredSwap;
        this._deferredSwap = null;
        if (job) {
          this._playClip(job.clipId, {
            loop: job.loop,
            onEnded: job.onEnded,
            waitForEnd: false,
          });
        }
      };
    }

    async _playClip(clipId, { loop = false, onEnded = null, waitForEnd = false } = {}) {
      if (this.reducedMotion || this.mediaUnavailable) {
        this.currentClip = clipId;
        if (!loop && onEnded) {
          setTimeout(onEnded, 1800);
        }
        return;
      }

      // Non-urgent ambient switch: wait until the active clip ends at Anchor Pose
      if (waitForEnd && this._hasActiveVideo && !this.isTransitioning) {
        this._scheduleAfterCurrentEnds(clipId, { loop, onEnded });
        return;
      }

      // Urgent switch cancels any pending anchor-pose wait
      this._deferredSwap = null;

      // Queue latest target if currently mid-transition (anti-ghosting lock)
      if (this.isTransitioning) {
        this._pendingPlay = { clipId, loop, onEnded, waitForEnd };
        return;
      }

      // Same clip already on screen: update loop/onended without redundant swap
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

      // Fetch/read 720p H.264 clip from Local Vault (RAM Blob URL / Phone CacheStorage / IndexedDB)
      let blobUrl;
      try {
        blobUrl = await this.vault.getBlobUrl(clipId, this.clipCandidates(clipId));
        if (this.onCacheUpdate) this.onCacheUpdate();
      } catch {
        if (token !== this._playToken) return;
        this.mediaUnavailable = true;
        this.isTransitioning = false;
        if (this.onMediaError) this.onMediaError(clipId);
        this._flushPending();
        return;
      }

      if (token !== this._playToken) {
        this.isTransitioning = false;
        this._flushPending();
        return;
      }

      // Step A: Keep oldVid SOLID at opacity:1 on z-index:1 (NEVER fade oldVid down concurrently!)
      if (this._hasActiveVideo) {
        oldVid.style.transition = "none";
        oldVid.style.zIndex = "1";
        oldVid.style.opacity = "1";
      }

      // Step B: Place newVid ON TOP (z-index:2) hidden at opacity:0 with local Blob URL
      newVid.pause();
      newVid.onended = null;
      newVid.onloadeddata = null;
      newVid.oncanplay = null;
      newVid.onerror = null;
      newVid.loop = loop;
      newVid.style.transition = "none";
      newVid.style.zIndex = "2";
      newVid.style.opacity = "0";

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

        // Step C: Ensure newVid has genuinely rendered a decoded frame before revealing
        await waitForRenderedFrame(newVid);
        if (token !== this._playToken) return;

        // Step D: Fast 110ms fade-in of newVid ON TOP of solid oldVid
        void newVid.offsetWidth;
        newVid.style.transition = `opacity ${FADE_DURATION_MS}ms ease-out`;
        newVid.style.opacity = "1";
        this.currentClip = clipId;

        if (!loop && onEnded) {
          newVid.onended = () => {
            if (this.activeIdx === newIdx && !this._deferredSwap) onEnded();
          };
        }

        // Step E: After 140ms (newVid is 100% solid), pause & reset oldVid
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
        newVid.style.opacity = "0";
        newVid.style.zIndex = "0";
        if (this.onMediaError) this.onMediaError(clipId);
        abortTransition();
      };

      newVid.onloadeddata = performSolidSwap;
      newVid.oncanplay = performSolidSwap;
      newVid.src = blobUrl;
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
          this.setState("bored", { urgent: false });
        }
      }, this.boredAfterMs);
      this.afkTimer = setTimeout(() => {
        if (!this.isBusy && (this.state === "idle" || this.state === "bored")) {
          this.setState("afk", { urgent: false });
        }
      }, this.afkAfterMs);
    }

    setState(newState, { urgent = false } = {}) {
      if (!STATE_CLIPS[newState]) return;

      // Enforce 800ms cooldown on listening transitions
      if (newState === "listening") {
        const now = Date.now();
        if (this.state === "listening" || now - this._lastListeningAt < LISTENING_COOLDOWN_MS) {
          return;
        }
        this._lastListeningAt = now;
      }

      const prevState = this.state;
      this.state = newState;

      // Non-urgent ambient transitions wait for active clip `onended` so cuts meet cleanly at Anchor Pose
      const isAmbient =
        !urgent &&
        (newState === "idle" || newState === "bored" || newState === "afk" || newState === "listening") &&
        (prevState === "idle" || prevState === "bored" || prevState === "afk" || prevState === "listening");

      if (newState === "idle") {
        this.isBusy = false;
        const nextIdle = pickRandom(STATE_CLIPS.idle, this.currentClip);
        this.onStateChange(newState, nextIdle);
        this._playClip(nextIdle, {
          loop: false,
          waitForEnd: isAmbient,
          onEnded: () => {
            if (this.state === "idle" && !this.isBusy) this.setState("idle", { urgent: true });
          },
        });
        this._resetInactivityTimers();
      } else if (newState === "listening") {
        this._clearTimers();
        const cid = pickRandom(STATE_CLIPS.listening, this.currentClip);
        this.onStateChange(newState, cid);
        this._playClip(cid, { loop: true, waitForEnd: isAmbient });
      } else if (newState === "thinking") {
        this.isBusy = true;
        this._clearTimers();
        const cid = pickRandom(STATE_CLIPS.thinking, this.currentClip);
        this.onStateChange(newState, cid);
        this._playClip(cid, { loop: true, waitForEnd: false });
      } else if (newState === "bored") {
        const cid = pickRandom(STATE_CLIPS.bored, this.currentClip);
        this.onStateChange(newState, cid);
        this._playClip(cid, {
          loop: false,
          waitForEnd: isAmbient,
          onEnded: () => {
            if (this.state === "bored" && !this.isBusy) this.setState("idle", { urgent: true });
          },
        });
      } else if (newState === "afk") {
        this.onStateChange(newState, "20_afk_sleepy");
        this._playClip("20_afk_sleepy", { loop: true, waitForEnd: isAmbient });
      }
    }

    onUserTyping(isTyping) {
      if (this.isBusy) return;
      if (isTyping && this.state !== "listening") {
        this.setState("listening", { urgent: false });
      } else if (!isTyping && this.state === "listening") {
        if (Date.now() - this._lastListeningAt < LISTENING_COOLDOWN_MS) return;
        this.setState("idle", { urgent: false });
      }
    }

    playResponse(res, durationMs) {
      this.isBusy = true;
      this._clearTimers();
      const yapClip = STATE_CLIPS.yap.includes(res.yap) ? res.yap : "06_yap_normal";
      const reactClip = STATE_CLIPS.react.includes(res.react) ? res.react : "none";
      const estMs = durationMs || Math.min(9000, Math.max(2400, (res.reply || "").length * 48));

      // Pre-warm react clip into local vault while yap is playing
      if (reactClip !== "none") {
        this.vault.getBlobUrl(reactClip, this.clipCandidates(reactClip)).catch(() => {});
      }

      this.state = "yap";
      this.onStateChange("yap", yapClip);
      this._playClip(yapClip, { loop: true, waitForEnd: false });

      this.yapStopTimer = setTimeout(() => {
        if (reactClip !== "none") {
          this.state = "react";
          this.onStateChange("react", reactClip);
          this._playClip(reactClip, {
            loop: false,
            waitForEnd: false,
            onEnded: () => this.setState("idle", { urgent: true }),
          });
        } else {
          this.setState("idle", { urgent: true });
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
      this.setState("thinking", { urgent: true });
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
        this.setState("idle", { urgent: true });
        throw err;
      }
    }

    async sendChatStream(message, history = [], callbacks = {}) {
      const onStatus = callbacks.onStatus || (() => {});
      const onDelta = callbacks.onDelta || (() => {});
      this.setState("thinking", { urgent: true });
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
                this._playClip("06_yap_normal", { loop: true, waitForEnd: false });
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
        this.setState("idle", { urgent: true });
        throw err;
      }
    }
  }

  ChristyAvatarController.STATE_CLIPS = STATE_CLIPS;
  ChristyAvatarController.ALL_CLIPS = ALL_CLIPS;
  ChristyAvatarController.DEFAULT_CDN_BASE = DEFAULT_CDN_BASE;
  return ChristyAvatarController;
});
