/* =========================================================================
   RenderMark v5 — Scroll-Driven Monumental Cinema & Kinetic Optical Engine
   60fps Curved Optical Horizon · Damped Rack-Focus · 3D Monolith · Spring Physics
   ========================================================================= */
(function () {
  "use strict";

  const DATA = window.RENDERMARK_DATA;
  const I18N = window.RENDERMARK_I18N;
  if (!DATA || !I18N) return;

  const METHOD_LABELS = {
    unified: "RenderMark",
    videoseal: "VideoSeal",
    pixelseal: "PixelSeal",
    trustmark_q: "TrustMark-Q",
  };

  const urlLang = new URLSearchParams(window.location.search).get("lang");
  let LANG = (urlLang === "zh" || urlLang === "en")
    ? urlLang
    : (localStorage.getItem("rendermark_lang") === "zh" ? "zh" : "en");

  const T = () => I18N[LANG];
  const langListeners = [];
  function onLangChange(fn) { langListeners.push(fn); }

  const clamp01 = (v) => Math.max(0, Math.min(1, v));
  const lerp = (a, b, t) => a + (b - a) * t;
  const smoothstep = (e0, e1, x) => {
    const t = clamp01((x - e0) / (e1 - e0));
    return t * t * (3 - 2 * t);
  };

  const imgCache = new Map();
  const loadedImgMap = new Map();
  const pixCache = new Map();
  function loadImg(src) {
    if (imgCache.has(src)) return imgCache.get(src);
    const p = new Promise((resolve) => {
      const im = new Image();
      im.onload = () => { loadedImgMap.set(src, im); resolve(im); };
      im.onerror = () => resolve(null);
      im.src = src;
    });
    imgCache.set(src, p);
    return p;
  }
  function getPixels(key, img) {
    if (pixCache.has(key)) return pixCache.get(key);
    try {
      const off = document.createElement("canvas");
      off.width = img.naturalWidth; off.height = img.naturalHeight;
      const octx = off.getContext("2d", { willReadFrequently: true });
      octx.drawImage(img, 0, 0);
      const data = octx.getImageData(0, 0, off.width, off.height).data;
      pixCache.set(key, data);
      return data;
    } catch (_) { pixCache.set(key, null); return null; }
  }

  function applyLanguage(newLang) {
    LANG = newLang === "zh" ? "zh" : "en";
    try { localStorage.setItem("rendermark_lang", LANG); } catch (_) {}
    document.documentElement.lang = LANG;
    document.title = T().page_title;

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const v = T()[el.dataset.i18n];
      if (typeof v === "string") el.textContent = v;
    });
    document.querySelectorAll("[data-i18n-html]").forEach((el) => {
      const v = T()[el.dataset.i18nHtml];
      if (typeof v === "string") el.innerHTML = v;
    });
    document.querySelectorAll("#lang-switch .lang-btn").forEach((b) => {
      b.classList.toggle("active", b.dataset.lang === LANG);
    });
    langListeners.forEach((fn) => fn());
  }

  document.querySelectorAll("#lang-switch .lang-btn").forEach((btn) => {
    btn.addEventListener("click", () => applyLanguage(btn.dataset.lang));
  });

  /* -----------------------------------------------------------------------
     POINTER SPECULAR SPOTLIGHT & REVEAL CHOREOGRAPHY
     ----------------------------------------------------------------------- */
  function initSurfaceFeel() {
    document.querySelectorAll(".spotlight-card").forEach((card) => {
      card.addEventListener("mousemove", (e) => {
        const r = card.getBoundingClientRect();
        card.style.setProperty("--mx", `${e.clientX - r.left}px`);
        card.style.setProperty("--my", `${e.clientY - r.top}px`);
      });
    });

    document.querySelectorAll('a[href^="#"]').forEach((a) => {
      a.addEventListener("click", (e) => {
        const id = a.getAttribute("href").slice(1);
        const target = id ? document.getElementById(id) : null;
        if (!target) return;
        e.preventDefault();
        target.scrollIntoView({ behavior: "smooth", block: "start" });
      });
    });

    const progBar = document.getElementById("scroll-progress");

    function syncChrome() {
      const maxS = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      progBar.style.width = `${clamp01(window.scrollY / maxS) * 100}%`;
    }
    window.addEventListener("scroll", syncChrome, { passive: true });
    window.addEventListener("resize", syncChrome, { passive: true });
    syncChrome();

    const els = document.querySelectorAll(".reveal");
    if ("IntersectionObserver" in window) {
      const io = new IntersectionObserver((entries) => {
        entries.forEach((en) => { if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); } });
      }, { threshold: 0.08, rootMargin: "0px 0px -24px 0px" });
      els.forEach((el) => io.observe(el));
    } else {
      els.forEach((el) => el.classList.add("in"));
    }
  }

  /* -----------------------------------------------------------------------
     CHAPTER I — NATIVE WEBGL GLSL 3D OPTICAL HORIZON SPHERE (120FPS GPU)
                 + ZERO-JANK DUAL-LAYER RACK FOCUS + 3D MONOLITH
     ----------------------------------------------------------------------- */
  function createWebGLHorizon(canvas) {
    const gl = canvas.getContext("webgl", { alpha: false, antialias: false, depth: false, powerPreference: "high-performance" });
    if (!gl) return null;

    const vsSrc = `
      attribute vec2 a_pos;
      void main() { gl_Position = vec4(a_pos, 0.0, 1.0); }
    `;
    const fsSrc = `
      precision highp float;
      uniform vec2 u_res;
      uniform float u_time;
      uniform float u_scroll;

      float hash21(vec2 p) {
        p = fract(p * vec2(234.34, 435.345));
        p += dot(p, p + 34.23);
        return fract(p.x * p.y);
      }

      float noise(vec2 p) {
        vec2 i = floor(p);
        vec2 f = fract(p);
        f = f * f * (3.0 - 2.0 * f);
        float a = hash21(i);
        float b = hash21(i + vec2(1.0, 0.0));
        float c = hash21(i + vec2(0.0, 1.0));
        float d = hash21(i + vec2(1.0, 1.0));
        return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
      }

      float fbm(vec2 p) {
        float v = 0.0, a = 0.5;
        mat2 m = mat2(0.80, -0.60, 0.60, 0.80);
        for (int i = 0; i < 4; i++) {
          v += a * noise(p);
          p = m * p * 2.04;
          a *= 0.5;
        }
        return v;
      }

      float starLayer(vec2 uv, float scale, float t) {
        vec2 gv = fract(uv * scale) - 0.5;
        vec2 id = floor(uv * scale);
        float h = hash21(id);
        if (h < 0.968) return 0.0;
        vec2 off = vec2(hash21(id + 11.7) - 0.5, hash21(id + 29.3) - 0.5) * 0.65;
        float d = length(gv - off);
        float tw = 0.55 + 0.45 * sin(t * (1.2 + fract(h * 17.0) * 2.6) + h * 62.8);
        return smoothstep(0.075, 0.0, d) * tw * (0.35 + 0.65 * fract(h * 91.0));
      }

      void main() {
        vec2 uv = (gl_FragCoord.xy - 0.5 * u_res) / u_res.y;
        float rise = smoothstep(0.0, 0.55, u_scroll);
        float settle = smoothstep(0.55, 1.0, u_scroll);

        // Deep cosmic space background
        vec3 col = mix(vec3(0.008, 0.011, 0.020), vec3(0.016, 0.026, 0.048), clamp(0.5 - uv.y, 0.0, 1.0));

        // Multi-layer parallax starfield
        vec2 starUV1 = uv + vec2(u_time * 0.0012, -u_scroll * 0.07);
        vec2 starUV2 = uv + vec2(-u_time * 0.0006, -u_scroll * 0.035);
        float stars = starLayer(starUV1, 14.0, u_time) * 0.9 + starLayer(starUV2, 26.0, u_time * 0.8) * 0.55;
        col += vec3(0.78, 0.88, 1.0) * stars * (1.0 - rise * 0.35);

        // Colossal 3D Planet / Optical Hemisphere positioned below camera
        float R = 2.15;
        float rimHeight = -0.35 + rise * 0.44 - settle * 0.14;
        vec3 ro = vec3(0.0, 0.0, 3.6);
        vec3 rd = normalize(vec3(uv, -2.05));
        vec3 sc = vec3(0.0, rimHeight - R, 0.15);

        vec3 oc = ro - sc;
        float b = dot(oc, rd);
        float c = dot(oc, oc) - R * R;
        float disc = b * b - c;

        // Closest approach to sphere surface (for physical outer Rayleigh atmosphere!)
        float tClosest = max(-b, 0.0);
        float distFromCenter = length(ro + rd * tClosest - sc);
        float alt = max(distFromCenter - R, 0.0);

        // Directional grazing solar key-light (asymmetric twilight terminator for cinematic drama!)
        vec3 lightDir = normalize(vec3(-0.34 + 0.10 * sin(u_time * 0.12), 0.78, -0.52));

        // Outer volumetric atmospheric halo (Rayleigh cerulean -> pearl-cyan -> deep indigo)
        float haloTight = exp(-alt * 34.0);
        float haloMid = exp(-alt * 8.2);
        float haloWide = exp(-alt * 2.5);
        float horMask = smoothstep(-0.55, 0.35, -uv.y + rise * 0.45);
        float solarBias = exp(-pow(uv.x + 0.12, 2.0) * (1.8 - rise * 0.35));

        vec3 atmoColor =
          vec3(0.96, 0.99, 1.0) * haloTight * (1.05 + rise * 0.35) * solarBias +
          vec3(0.28, 0.82, 0.92) * haloMid * (0.50 + rise * 0.25) * (0.42 + 0.58 * solarBias) +
          vec3(0.18, 0.38, 0.88) * haloWide * (0.28 + rise * 0.14) * horMask;

        if (disc > 0.0) {
          float tHit = -b - sqrt(disc);
          vec3 p = ro + rd * tHit;
          vec3 N = normalize(p - sc);
          vec3 V = -rd;

          // Spherical coordinates with slow majestic rotation + scroll pitch
          float pitch = 0.24 - rise * 0.15;
          float cp = cos(pitch), sp = sin(pitch);
          vec3 Nr = vec3(N.x, N.y * cp - N.z * sp, N.y * sp + N.z * cp);
          float lon = atan(Nr.x, Nr.z) + u_time * 0.028;
          float lat = asin(clamp(Nr.y, -1.0, 1.0));

          // Layered painterly atmospheric cloud wisps & subtle topographic relief
          vec2 sphereUV = vec2(lon * 2.6, lat * 4.8);
          float f1 = fbm(sphereUV + vec2(u_time * 0.008, 0.0));
          float f2 = fbm(sphereUV * 2.3 + vec2(f1 * 1.4 - u_time * 0.014, f1 * 0.9));
          float f3 = fbm(sphereUV * 4.8 - vec2(u_time * 0.018, 2.1));
          float clouds = smoothstep(0.36, 0.82, f2 * 0.65 + f3 * 0.35);
          float wisps = smoothstep(0.52, 0.88, f2) * f3;

          // Ultra-delicate precision micro-dot coordinate veil (only catches grazing rim light)
          float dLat = abs(sin(lat * 44.0));
          float dLon = abs(sin(lon * 36.0));
          float microDot = smoothstep(0.985, 0.998, dLat) * smoothstep(0.985, 0.998, dLon);

          // Physically inspired Fresnel rim scattering & asymmetric twilight terminator
          float ndv = max(dot(N, V), 0.0);
          float fresnel = pow(1.0 - ndv, 4.6);
          float fresnelMid = pow(1.0 - ndv, 2.2);
          float sunDot = clamp(dot(N, lightDir), 0.0, 1.0);
          float terminator = smoothstep(-0.18, 0.58, dot(N, lightDir));

          // Deep velvet planetary body with sunlit cloud strata near horizon
          vec3 surf = vec3(0.009, 0.014, 0.026);
          surf += vec3(0.05, 0.15, 0.28) * clouds * (0.25 + 0.75 * terminator) * (0.35 + 0.65 * fresnelMid);
          surf += vec3(0.36, 0.78, 0.92) * wisps * terminator * fresnelMid * 0.55;
          surf += vec3(0.55, 0.95, 0.92) * microDot * fresnelMid * 0.42;

          // Inner Rayleigh atmospheric scatter (deep sapphire -> optical cyan -> warm pearl sun-glint)
          vec3 rimTint = mix(vec3(0.14, 0.40, 0.92), vec3(0.34, 0.90, 0.92), clamp(fresnel * 1.5, 0.0, 1.0));
          surf += rimTint * fresnel * (1.30 + rise * 0.40) * (0.38 + 0.62 * solarBias);
          // Warm champagne-white solar crescent right along the grazing peak
          surf += vec3(1.0, 0.97, 0.92) * pow(1.0 - ndv, 13.0) * (1.35 + rise * 0.35) * solarBias * (0.35 + 0.65 * sunDot);

          col = surf;
        } else {
          col += atmoColor;
        }

        // Subtle filmic tone mapping + anti-banding dither
        col = col / (1.0 + col * 0.45);
        col = pow(max(col, 0.0), vec3(0.96));
        col += (hash21(gl_FragCoord.xy + fract(u_time)) - 0.5) * (1.0 / 255.0);
        gl_FragColor = vec4(col, 1.0);
      }
    `;

    function compile(type, src) {
      const sh = gl.createShader(type);
      gl.shaderSource(sh, src);
      gl.compileShader(sh);
      if (!gl.getShaderParameter(sh, gl.COMPILE_STATUS)) {
        gl.deleteShader(sh);
        return null;
      }
      return sh;
    }
    const vs = compile(gl.VERTEX_SHADER, vsSrc);
    const fs = compile(gl.FRAGMENT_SHADER, fsSrc);
    if (!vs || !fs) return null;

    const prog = gl.createProgram();
    gl.attachShader(prog, vs);
    gl.attachShader(prog, fs);
    gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return null;

    gl.useProgram(prog);
    const buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]), gl.STATIC_DRAW);
    const loc = gl.getAttribLocation(prog, "a_pos");
    gl.enableVertexAttribArray(loc);
    gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);

    const uRes = gl.getUniformLocation(prog, "u_res");
    const uTime = gl.getUniformLocation(prog, "u_time");
    const uScroll = gl.getUniformLocation(prog, "u_scroll");

    return {
      render(p, t) {
        gl.viewport(0, 0, canvas.width, canvas.height);
        gl.uniform2f(uRes, canvas.width, canvas.height);
        gl.uniform1f(uTime, t);
        gl.uniform1f(uScroll, p);
        gl.drawArrays(gl.TRIANGLES, 0, 6);
      },
    };
  }

  function initMonumentalOpening() {
    const track = document.getElementById("opening");
    const sticky = document.getElementById("opening-sticky");
    const topbar = document.getElementById("topbar");
    const sanctuaryEl = document.getElementById("sanctuary");
    const titleSharp = document.getElementById("title-sharp");
    const titleBlur = document.getElementById("title-blur");
    const monolithPlane = document.getElementById("monolith-plane");
    const scrollCue = document.getElementById("scroll-cue");
    const hCanvas = document.getElementById("horizon-canvas");

    const glHorizon = (typeof window.createV6MuseumOpening === "function" && window.createV6MuseumOpening(hCanvas))
      || createWebGLHorizon(hCanvas);
    const fallbackCtx = glHorizon ? null : hCanvas.getContext("2d");

    let targetP = 0, curP = 0, lastTime = performance.now(), elapsed = 0;
    let userTouchedCurtain = false;
    let onScrollCurtain = null;
    let onLiveMicroTick = null;

    function resizeHorizon() {
      if (typeof window.createV6MuseumOpening === "function") return;
      // Cap DPR at 1.5 for shader canvas: razor sharp on Retina, 2x less fill-rate -> locked 120fps!
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      const w = hCanvas.clientWidth || window.innerWidth;
      const h = hCanvas.clientHeight || window.innerHeight;
      const nw = Math.max(1, Math.round(w * dpr));
      const nh = Math.max(1, Math.round(h * dpr));
      if (hCanvas.width !== nw || hCanvas.height !== nh) {
        hCanvas.width = nw;
        hCanvas.height = nh;
      }
    }

    function readScrollProgress() {
      const rect = track.getBoundingClientRect();
      const maxTravel = Math.max(1, track.offsetHeight - window.innerHeight);
      targetP = clamp01(-rect.top / maxTravel);
    }

    function drawFallback(p) {
      if (!fallbackCtx) return;
      const W = hCanvas.width, H = hCanvas.height;
      fallbackCtx.fillStyle = "#03050A";
      fallbackCtx.fillRect(0, 0, W, H);
      const R = Math.max(W, H) * 1.15;
      const rise = smoothstep(0.0, 0.55, p);
      const rimY = H * (0.85 - rise * 0.42);
      const cy = rimY + R;
      const g = fallbackCtx.createRadialGradient(W * 0.5, cy, R * 0.94, W * 0.5, cy, R * 1.16);
      g.addColorStop(0, "rgba(76,232,214,0)");
      g.addColorStop(0.25, "rgba(76,232,214,0.28)");
      g.addColorStop(0.6, "rgba(80,120,255,0.12)");
      g.addColorStop(1, "rgba(3,5,10,0)");
      fallbackCtx.fillStyle = g;
      fallbackCtx.fillRect(0, 0, W, H);
      fallbackCtx.fillStyle = "#060B14";
      fallbackCtx.beginPath(); fallbackCtx.arc(W * 0.5, cy, R, 0, Math.PI * 2); fallbackCtx.fill();
    }

    function tick(now) {
      const dt = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;
      elapsed += dt;

      // Only render horizon when opening track is near viewport
      const rect = track.getBoundingClientRect();
      const visible = rect.bottom > -200 && rect.top < window.innerHeight + 200;

      if (visible) {
        const isMobile = window.innerWidth <= 720;
        if (!isMobile) {
          // Frame-rate independent smooth exponential damping (feels identical at 60Hz & 120Hz!)
          const alpha = 1 - Math.exp(-12 * dt);
          curP = lerp(curP, targetP, alpha);
          if (Math.abs(curP - targetP) < 0.0002) curP = targetP;

          // 1. ZERO-JANK DUAL-LAYER GPU RACK FOCUS (pure transform + opacity, ZERO filter raster!)
          const titleOut = smoothstep(0.01, 0.38, curP);
          const scale = (1 - titleOut * 0.14).toFixed(4);
          const ty = (-titleOut * 52).toFixed(1);
          const xform = `translate3d(0, ${ty}px, 0) scale(${scale})`;

          // Sharp fades out cleanly while pre-blurred ghost peaks mid-transition then fades into the void
          const sharpOpacity = Math.max(0, 1 - titleOut * 1.45).toFixed(3);
          const blurOpacity = (Math.sin(titleOut * Math.PI) * 0.72).toFixed(3);

          titleSharp.style.transform = xform;
          titleSharp.style.opacity = sharpOpacity;
          titleSharp.style.pointerEvents = titleOut > 0.45 ? "none" : "auto";

          titleBlur.style.transform = xform;
          titleBlur.style.opacity = blurOpacity;

          if (scrollCue) scrollCue.style.opacity = String(Math.max(0, 1 - curP * 9).toFixed(2));

          // 2. 3D OPTICAL MONOLITH RISE (emerges gracefully over the 3D horizon p = 0.28 -> 0.80)
          const monoIn = smoothstep(0.28, 0.80, curP);
          const monoAlpha = smoothstep(0.26, 0.50, curP);
          const monoY = ((1 - monoIn) * 26).toFixed(2);
          const rotX = ((1 - monoIn) * 20).toFixed(2);
          const monoScale = (0.85 + monoIn * 0.15).toFixed(4);
          monolithPlane.style.opacity = monoAlpha.toFixed(3);
          monolithPlane.style.transform = `perspective(1500px) translate3d(0, ${monoY}vh, 0) rotateX(${rotX}deg) scale(${monoScale})`;
          monolithPlane.classList.toggle("interactive", curP > 0.46);

          // Synchronous zero-allocation X-ray curtain sweep during scroll
          if (!userTouchedCurtain && onScrollCurtain && curP > 0.28 && curP < 0.96) {
            const sweep = 0.82 - smoothstep(0.32, 0.86, curP) * 0.36;
            onScrollCurtain(sweep);
          }
        }

        if (glHorizon) glHorizon.render(isMobile ? 0.18 : curP, elapsed);
        else drawFallback(isMobile ? 0.18 : curP);
        if (onLiveMicroTick) onLiveMicroTick(true, isMobile ? 1.0 : curP);
      } else if (onLiveMicroTick) {
        onLiveMicroTick(false, curP);
      }

      // Unified dark-obsidian cinema chrome throughout (zero jarring white flash!)
      if (sticky) sticky.classList.remove("is-museum-light");
      if (topbar) topbar.classList.remove("on-light");

      requestAnimationFrame(tick);
    }

    resizeHorizon();
    readScrollProgress();
    window.addEventListener("scroll", readScrollProgress, { passive: true });
    window.addEventListener("resize", () => { resizeHorizon(); readScrollProgress(); }, { passive: true });
    requestAnimationFrame(tick);

    // --- INTERACTIVE 20x MICROSCOPE INSIDE THE MONOLITH ---
    const canvas = document.getElementById("micro-canvas");
    const ctx = canvas.getContext("2d");
    const sceneTabs = document.getElementById("micro-scene-tabs");
    const methodTabs = document.getElementById("micro-method-tabs");
    const modeTabs = document.getElementById("micro-mode-tabs");
    const badgeTL = document.getElementById("micro-badge-tl");
    const badgeTR = document.getElementById("micro-badge-tr");
    const teleXY = document.getElementById("tele-xy");
    const teleDelta = document.getElementById("tele-delta");
    const telePsnr = document.getElementById("tele-psnr");
    const teleFlatVar = document.getElementById("tele-flatvar");
    const teleBgDtLab = document.getElementById("tele-bgdtlab");

    const bgTargets = [[0.45, 0.34], [0.16, 0.24], [0.16, 0.72]];
    // Default to 4x Dual Loupe: keeps 90% of viewport silky strobe-free RGB while magnifying 4x RGB vs 20x |Δ| inside the lens!
    const state = {
      sceneIdx: 1, method: "unified", mode: "loupe",
      nx: DATA.hero_scenes[1].default_loupe[0], ny: DATA.hero_scenes[1].default_loupe[1],
      splitX: 0.50, dragging: false, playing: true,
    };

    // Frame-locked single-stacked live video microscope player (top 720p RGB + bottom 720p 20x |Δ|)
    const microPlayBtn = document.getElementById("micro-play-btn");
    const microVid = document.createElement("video");
    microVid.loop = true;
    microVid.muted = true;
    microVid.playsInline = true;
    microVid.preload = "auto";
    microVid.setAttribute("playsinline", "");
    microVid.setAttribute("muted", "");
    let activeVidKey = "";
    let microVidReadyKey = "";
    microVid.addEventListener("loadeddata", () => {
      microVidReadyKey = activeVidKey;
      if (state.playing) microVid.play().catch(() => {});
      drawMicroSync(false);
    });
    if (microPlayBtn) {
      microPlayBtn.addEventListener("click", () => {
        state.playing = !state.playing;
        microPlayBtn.textContent = state.playing ? T().micro_pause : T().micro_play;
        if (state.playing) { microVid.play().catch(() => {}); } else { microVid.pause(); }
        drawMicroSync(false);
      });
    }
    function syncMicroVideo(sc, m) {
      const k = `${sc.id}::${m}`;
      if (k === activeVidKey) return;
      activeVidKey = k;
      microVidReadyKey = "";
      microVid.src = `assets/videos/micro_${sc.id}_${m}_stack.mp4`;
      microVid.load();
      if (state.playing) microVid.play().catch(() => {});
    }
    onLiveMicroTick = (inView, pVal) => {
      const shouldPlay = inView && pVal > 0.22 && state.playing;
      if (shouldPlay) {
        if (microVid.paused && microVid.readyState >= 2) microVid.play().catch(() => {});
        if (microVidReadyKey === activeVidKey && microVid.readyState >= 2) drawMicroSync(false);
      } else if (!microVid.paused) {
        microVid.pause();
      }
    };

    DATA.hero_scenes.forEach((sc, idx) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "sbtn" + (idx === state.sceneIdx ? " active" : "");
      btn.textContent = sc.title.split("·")[0].trim();
      btn.addEventListener("click", () => {
        state.sceneIdx = idx;
        state.nx = sc.default_loupe[0]; state.ny = sc.default_loupe[1];
        sceneTabs.querySelectorAll(".sbtn").forEach((b, i) => b.classList.toggle("active", i === idx));
        renderMicro();
      });
      sceneTabs.appendChild(btn);
    });

    ["unified", "videoseal", "pixelseal", "trustmark_q"].forEach((m) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "sbtn" + (m === state.method ? " active" : "");
      btn.textContent = METHOD_LABELS[m];
      btn.addEventListener("click", () => {
        state.method = m;
        methodTabs.querySelectorAll(".sbtn").forEach((b) => b.classList.toggle("active", b === btn));
        renderMicro();
      });
      methodTabs.appendChild(btn);
    });

    modeTabs.querySelectorAll(".sbtn").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.mode = btn.dataset.mode;
        userTouchedCurtain = true;
        modeTabs.querySelectorAll(".sbtn").forEach((b) => b.classList.toggle("active", b === btn));
        renderMicro();
      });
    });

    document.getElementById("pin-bg").addEventListener("click", () => {
      state.mode = "loupe"; userTouchedCurtain = true;
      modeTabs.querySelectorAll(".sbtn").forEach((b) => b.classList.toggle("active", b.dataset.mode === "loupe"));
      [state.nx, state.ny] = bgTargets[state.sceneIdx]; renderMicro();
    });
    document.getElementById("pin-edge").addEventListener("click", () => {
      state.mode = "loupe"; userTouchedCurtain = true;
      modeTabs.querySelectorAll(".sbtn").forEach((b) => b.classList.toggle("active", b.dataset.mode === "loupe"));
      const sc = DATA.hero_scenes[state.sceneIdx];
      state.nx = (sc.roi[0] + sc.roi[2] * 0.5) / 1280;
      state.ny = (sc.roi[1] + sc.roi[3] * 0.5) / 720;
      renderMicro();
    });

    function updatePointer(e) {
      const rect = canvas.getBoundingClientRect();
      const cx = e.touches ? e.touches[0].clientX : e.clientX;
      const cy = e.touches ? e.touches[0].clientY : e.clientY;
      const nx = Math.max(0.02, Math.min(0.98, (cx - rect.left) / rect.width));
      const ny = Math.max(0.03, Math.min(0.97, (cy - rect.top) / rect.height));
      userTouchedCurtain = true;
      if (state.mode === "split") state.splitX = nx; else { state.nx = nx; state.ny = ny; }
      renderMicro();
    }

    canvas.addEventListener("mousemove", (e) => { if (state.mode === "loupe" || state.dragging) updatePointer(e); });
    canvas.addEventListener("mousedown", (e) => { state.dragging = true; updatePointer(e); });
    window.addEventListener("mouseup", () => { state.dragging = false; });
    canvas.addEventListener("touchstart", (e) => { state.dragging = true; updatePointer(e); }, { passive: true });
    canvas.addEventListener("touchmove", (e) => { updatePointer(e); }, { passive: true });

    onScrollCurtain = (sx) => {
      if (state.mode !== "split") return;
      if (Math.abs(state.splitX - sx) > 0.002) { state.splitX = sx; drawMicroSync(false); }
    };

    function drawMicroSync(readPixelDelta) {
      const sc = DATA.hero_scenes[state.sceneIdx], m = state.method;
      syncMicroVideo(sc, m);
      const cleanSrc = `assets/frames/${sc.id}_clean.png`;
      const markedSrc = `assets/frames/${sc.id}_${m}.png`;
      const resSrc = `assets/frames/${sc.id}_${m}_res20.png`;
      const cleanImg = loadedImgMap.get(cleanSrc);
      const markedImg = loadedImgMap.get(markedSrc);
      const resImg = loadedImgMap.get(resSrc);
      const useLive = (microVidReadyKey === `${sc.id}::${m}` && microVid.readyState >= 2 && microVid.videoWidth >= 1280 && microVid.videoHeight >= 1440);
      if (!useLive && (!markedImg || !resImg)) return false;

      const W = 1280, H = 720;
      const drawRgb = (sx, sy, sw, sh, dx, dy, dw, dh) => {
        if (useLive) ctx.drawImage(microVid, sx, sy, sw, sh, dx, dy, dw, dh);
        else ctx.drawImage(markedImg, sx, sy, sw, sh, dx, dy, dw, dh);
      };
      const drawRes = (sx, sy, sw, sh, dx, dy, dw, dh) => {
        if (useLive) ctx.drawImage(microVid, sx, sy + H, sw, sh, dx, dy, dw, dh);
        else ctx.drawImage(resImg, sx, sy, sw, sh, dx, dy, dw, dh);
      };

      ctx.clearRect(0, 0, W, H);
      const met = sc.metrics[m];
      if (microPlayBtn) microPlayBtn.textContent = state.playing ? T().micro_pause : T().micro_play;
      const timeTag = useLive
        ? (state.playing ? `LIVE 30FPS · ${microVid.currentTime.toFixed(1)}s` : `PAUSED · ${microVid.currentTime.toFixed(2)}s`)
        : `Frame ${sc.frame}`;
      badgeTL.textContent = `${METHOD_LABELS[m]} · ${sc.title} · ${timeTag}`;
      telePsnr.textContent = `${met.psnr.toFixed(2)} dB`;
      teleFlatVar.textContent = met.flat_var.toFixed(5);
      teleFlatVar.className = "mt-v mono " + (met.flat_var === 0 ? "good" : "bad");
      teleBgDtLab.textContent = met.bg_dtlab !== null ? met.bg_dtlab.toFixed(6) : T().unreported;
      teleBgDtLab.className = "mt-v mono " + (met.bg_dtlab === 0 ? "good" : "");

      const px = Math.round((state.mode === "split" ? state.splitX : state.nx) * (W - 1));
      const py = Math.round(state.ny * (H - 1));
      teleXY.textContent = `${px}, ${py}`;
      if (readPixelDelta && cleanImg && markedImg) {
        const cPix = getPixels(cleanSrc, cleanImg), mPix = getPixels(markedSrc, markedImg);
        if (cPix && mPix) {
          const idx = (py * W + px) * 4;
          const d = (Math.abs(mPix[idx] - cPix[idx]) + Math.abs(mPix[idx + 1] - cPix[idx + 1]) + Math.abs(mPix[idx + 2] - cPix[idx + 2])) / 3;
          teleDelta.textContent = d.toFixed(2);
          teleDelta.className = "mt-v mono " + (d < 0.05 ? "good" : "bad");
        }
      } else if (!readPixelDelta && teleDelta.textContent === "—") {
        teleDelta.textContent = m === "unified" ? "0.00" : "—";
      }

      if (state.mode === "residual") { drawRes(0, 0, W, H, 0, 0, W, H); badgeTR.textContent = T().badge_res; return true; }
      if (state.mode === "split") {
        const sx = Math.round(state.splitX * W);
        drawRgb(0, 0, W, H, 0, 0, W, H);
        ctx.save(); ctx.beginPath(); ctx.rect(sx, 0, W - sx, H); ctx.clip(); drawRes(0, 0, W, H, 0, 0, W, H); ctx.restore();
        const beam = ctx.createLinearGradient(sx - 20, 0, sx + 20, 0);
        beam.addColorStop(0, "rgba(76, 232, 214, 0)");
        beam.addColorStop(0.5, "rgba(76, 232, 214, 0.28)");
        beam.addColorStop(1, "rgba(76, 232, 214, 0)");
        ctx.fillStyle = beam; ctx.fillRect(sx - 20, 0, 40, H);
        ctx.strokeStyle = "rgba(255,255,255,0.92)"; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(sx, 0); ctx.lineTo(sx, H); ctx.stroke();
        ctx.fillStyle = "rgba(6,8,14,0.9)"; ctx.strokeStyle = m === "unified" ? "#4CE8D6" : "#FF6B5B"; ctx.lineWidth = 2.5;
        ctx.beginPath(); ctx.arc(sx, H * 0.5, 22, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        ctx.fillStyle = "#FFF"; ctx.font = "600 15px -apple-system, sans-serif"; ctx.textAlign = "center"; ctx.textBaseline = "middle";
        ctx.fillText("‹ ›", sx, H * 0.5);
        badgeTR.textContent = T().badge_split; return true;
      }

      drawRgb(0, 0, W, H, 0, 0, W, H);
      badgeTR.textContent = T().badge_loupe;
      const cx = state.nx * W, cy = state.ny * H, R = 152, zoom = 4;
      const srcW = (R * 2) / zoom, srcH = (R * 2) / zoom;
      const sx0 = Math.max(0, Math.min(W - srcW, cx - srcW / 2));
      const sy0 = Math.max(0, Math.min(H - srcH, cy - srcH / 2));
      const lx = Math.max(R + 18, Math.min(W - R - 18, cx));
      const ly = Math.max(R + 18, Math.min(H - R - 18, cy));

      ctx.save(); ctx.shadowColor = "rgba(0,0,0,0.72)"; ctx.shadowBlur = 24;
      ctx.beginPath(); ctx.arc(lx, ly, R, 0, Math.PI * 2); ctx.fillStyle = "#000"; ctx.fill(); ctx.restore();
      ctx.save(); ctx.beginPath(); ctx.arc(lx, ly, R, Math.PI * 0.5, Math.PI * 1.5); ctx.closePath(); ctx.clip();
      ctx.imageSmoothingEnabled = false; drawRgb(sx0, sy0, srcW, srcH, lx - R, ly - R, R * 2, R * 2); ctx.restore();
      ctx.save(); ctx.beginPath(); ctx.arc(lx, ly, R, -Math.PI * 0.5, Math.PI * 0.5); ctx.closePath(); ctx.clip();
      ctx.imageSmoothingEnabled = false; drawRes(sx0, sy0, srcW, srcH, lx - R, ly - R, R * 2, R * 2); ctx.restore();

      ctx.strokeStyle = "rgba(255,255,255,0.78)"; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.moveTo(lx, ly - R); ctx.lineTo(lx, ly + R); ctx.stroke();
      ctx.strokeStyle = m === "unified" ? "#4CE8D6" : "rgba(255,255,255,0.9)"; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.arc(lx, ly, R, 0, Math.PI * 2); ctx.stroke();
      ctx.fillStyle = "rgba(6,8,14,0.8)"; ctx.fillRect(lx - 76, ly + R - 34, 62, 20); ctx.fillRect(lx + 14, ly + R - 34, 62, 20);
      ctx.font = "600 11px Menlo, monospace"; ctx.textAlign = "center"; ctx.textBaseline = "middle";
      ctx.fillStyle = "#FFF"; ctx.fillText("4× RGB", lx - 45, ly + R - 24);
      ctx.fillStyle = "#4CE8D6"; ctx.fillText("20× |Δ|", lx + 45, ly + R - 24);
      return true;
    }

    async function renderMicro() {
      if (drawMicroSync(true)) return;
      const sc = DATA.hero_scenes[state.sceneIdx], m = state.method;
      await Promise.all([
        loadImg(`assets/frames/${sc.id}_clean.png`),
        loadImg(`assets/frames/${sc.id}_${m}.png`),
        loadImg(`assets/frames/${sc.id}_${m}_res20.png`),
      ]);
      drawMicroSync(true);
    }

    onLangChange(renderMicro);
    renderMicro();
  }

  /* -----------------------------------------------------------------------
     CHAPTER II-A — LIVE 2-AFC BLIND DUEL WITH ANIMATED X-RAY SCAN WIPE
     ----------------------------------------------------------------------- */
  function initBlindDuel() {
    const tabsEl = document.getElementById("afc-round-tabs");
    const vidA = document.getElementById("afc-vid-a"), vidB = document.getElementById("afc-vid-b");
    const xrayA = document.getElementById("afc-xray-a"), xrayB = document.getElementById("afc-xray-b");
    const cardA = document.getElementById("afc-card-a"), cardB = document.getElementById("afc-card-b");
    const statusA = document.getElementById("afc-status-a"), statusB = document.getElementById("afc-status-b");
    const banner = document.getElementById("afc-reveal-banner"), revealText = document.getElementById("afc-reveal-text");
    const scoreEl = document.getElementById("afc-score"), xrayBtn = document.getElementById("afc-xray-toggle"), playBtn = document.getElementById("afc-play-toggle");

    const rounds = (DATA.duel_scenes || DATA.hero_scenes).map((sc) => ({ sc, markedSide: Math.random() < 0.5 ? "A" : "B", guess: null, showXray: false }));
    let current = 0, playing = true;

    rounds.forEach((r, idx) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "sbtn" + (idx === 0 ? " active" : "");
      btn.textContent = r.sc.title.split("·")[0].trim();
      btn.addEventListener("click", () => { current = idx; renderRound(false); });
      tabsEl.appendChild(btn);
    });

    function renderRound(keepPlayback) {
      const r = rounds[current], sc = r.sc;
      tabsEl.querySelectorAll(".sbtn").forEach((b, i) => b.classList.toggle("active", i === current));
      const cleanVid = `assets/videos/${sc.id}_clean.mp4`, markVid = `assets/videos/${sc.id}_rendermark.mp4`;
      const resImg = `assets/frames/${sc.id}_unified_res20.png`;
      const srcA = r.markedSide === "A" ? markVid : cleanVid, srcB = r.markedSide === "B" ? markVid : cleanVid;
      if (!keepPlayback) {
        if (vidA.getAttribute("src") !== srcA) vidA.setAttribute("src", srcA);
        if (vidB.getAttribute("src") !== srcB) vidB.setAttribute("src", srcB);
        vidA.currentTime = 0; vidB.currentTime = 0;
        if (playing) { vidA.play().catch(() => {}); vidB.play().catch(() => {}); }
      }
      playBtn.textContent = playing ? T().afc_pause : T().afc_play;
      xrayA.src = resImg; xrayB.src = resImg;
      xrayA.classList.toggle("visible", r.showXray && r.markedSide === "A");
      xrayB.classList.toggle("visible", r.showXray && r.markedSide === "B");

      const revealed = r.guess !== null;
      cardA.classList.toggle("is-marked", revealed && r.markedSide === "A");
      cardB.classList.toggle("is-marked", revealed && r.markedSide === "B");
      if (!revealed) {
        statusA.textContent = T().afc_unrevealed; statusB.textContent = T().afc_unrevealed;
        statusA.className = "duel-state"; statusB.className = "duel-state";
        banner.hidden = true;
      } else {
        statusA.textContent = r.markedSide === "A" ? T().afc_marked_tag : T().afc_clean_tag;
        statusB.textContent = r.markedSide === "B" ? T().afc_marked_tag : T().afc_clean_tag;
        statusA.className = "duel-state " + (r.markedSide === "A" ? "marked" : "");
        statusB.className = "duel-state " + (r.markedSide === "B" ? "marked" : "");
        const m = sc.metrics.unified;
        revealText.innerHTML = (r.guess === r.markedSide ? T().afc_right : T().afc_wrong)(r.markedSide, m.flat_var.toFixed(5), m.bg_max_abs.toFixed(2), m.psnr.toFixed(2));
        banner.hidden = false;
        xrayBtn.textContent = r.showXray ? T().afc_hide_xray : T().afc_show_xray;
      }
      document.querySelectorAll(".duel-btn").forEach((btn) => { btn.disabled = revealed; });
      const ans = rounds.filter((x) => x.guess !== null), ok = ans.filter((x) => x.guess === x.markedSide);
      scoreEl.textContent = `${ok.length} / ${ans.length}`;
    }

    document.querySelectorAll(".duel-btn").forEach((btn) => { btn.addEventListener("click", () => { rounds[current].guess = btn.dataset.pick; renderRound(true); }); });
    xrayBtn.addEventListener("click", () => { rounds[current].showXray = !rounds[current].showXray; renderRound(true); });
    document.getElementById("afc-next-round").addEventListener("click", () => { current = (current + 1) % rounds.length; renderRound(false); });
    document.getElementById("afc-reshuffle").addEventListener("click", () => {
      rounds.forEach((r) => { r.markedSide = Math.random() < 0.5 ? "A" : "B"; r.guess = null; r.showXray = false; });
      renderRound(false);
    });
    playBtn.addEventListener("click", () => {
      playing = !playing; playBtn.textContent = playing ? T().afc_pause : T().afc_play;
      if (playing) { vidB.currentTime = vidA.currentTime; vidA.play().catch(() => {}); vidB.play().catch(() => {}); }
      else { vidA.pause(); vidB.pause(); }
    });
    onLangChange(() => renderRound(true));
    renderRound(false);
  }

  /* -----------------------------------------------------------------------
     CHAPTER II-B — KINETIC ANTI-PHASE PHYSICS (SPRING ROTATION + SCAN WAVE)
     ----------------------------------------------------------------------- */
  function initPhysicsLab() {
    const sceneCanvas = document.getElementById("sim-scene-canvas"), sctx = sceneCanvas.getContext("2d");
    const scopeCanvas = document.getElementById("sim-scope-canvas"), octx = scopeCanvas.getContext("2d");
    const slider = document.getElementById("sim-slider"), playBtn = document.getElementById("sim-play-btn");
    const frameReadout = document.getElementById("sim-frame-readout"), routeTag = document.getElementById("sim-route-tag");
    const meanVal = document.getElementById("sim-mean-val"), snrVal = document.getElementById("sim-snr-val"), hexVal = document.getElementById("sim-hex-val");
    const verdictEl = document.getElementById("sim-verdict"), explainEl = document.getElementById("sim-explain");

    const sim = { policy: "object", deflicker: false, rot180: false, pip: false, playing: true, t: 0, rotAngle: 0, scanX: -1 };
    const slotSigns = [1, -1, 1, 1, -1, 1, -1, -1, 1, -1, 1, 1, -1, -1, 1, -1, 1, 1, -1, -1];
    function carrier(t) { const u = ((t % 160) + 160) % 160; return slotSigns[Math.floor(u / 8)] * (Math.floor(u / 4) % 2 === 0 ? 1 : -1); }
    const clamp = (v) => Math.max(0, Math.min(255, v));

    function roundRect(ctx, x, y, w, h, r) {
      ctx.beginPath(); ctx.moveTo(x + r, y); ctx.arcTo(x + w, y, x + w, y + h, r);
      ctx.arcTo(x + w, y + h, x, y + h, r); ctx.arcTo(x, y + h, x, y, r); ctx.arcTo(x, y, x + w, y, r); ctx.closePath();
    }

    document.getElementById("sim-policy-tabs").querySelectorAll(".sbtn").forEach((btn) => {
      btn.addEventListener("click", () => {
        sim.policy = btn.dataset.policy;
        document.getElementById("sim-policy-tabs").querySelectorAll(".sbtn").forEach((b) => b.classList.toggle("active", b === btn));
        updateReadout();
      });
    });
    ["deflicker", "rot180", "pip"].forEach((k) => {
      document.getElementById("sim-" + k).addEventListener("change", (e) => {
        sim[k] = e.target.checked;
        if (k === "deflicker" && sim.deflicker) sim.scanX = 0;
        updateReadout();
      });
    });
    slider.addEventListener("input", () => { sim.t = Number(slider.value); updateReadout(); });
    playBtn.addEventListener("click", () => { sim.playing = !sim.playing; playBtn.textContent = sim.playing ? T().wb_pause : T().wb_play; });

    function updateReadout() {
      const t = sim.t, d = carrier(t), slot = Math.floor(t / 8);
      frameReadout.textContent = `t = ${String(t).padStart(3, "0")} / 160 · Slot ${String(slot).padStart(2, "0")}`;
      routeTag.textContent = sim.policy === "object" ? T().wb_mode_obj : T().wb_mode_glob;
      playBtn.textContent = sim.playing ? T().wb_pause : T().wb_play;

      const survives = sim.policy === "object" ? true : (!sim.deflicker && !sim.pip);
      meanVal.textContent = sim.policy === "object" ? "0.000" : (sim.deflicker ? "0.000*" : `${d > 0 ? "+" : ""}${d.toFixed(3)}`);
      if (survives) {
        snrVal.textContent = sim.policy === "object" ? "+18.4 dB" : "+14.2 dB";
        hexVal.textContent = "0xD1ADB7C9";
        verdictEl.textContent = T().wb_pass; verdictEl.className = "mono ps-status pass";
      } else {
        snrVal.textContent = sim.deflicker ? "−2.1 dB" : "+1.4 dB";
        hexVal.textContent = "0x4A91E02F";
        verdictEl.textContent = T().wb_fail; verdictEl.className = "mono ps-status fail";
      }

      if (sim.policy === "object") {
        const st = [];
        if (sim.deflicker) st.push(T().wb_st_def);
        if (sim.rot180) st.push(T().wb_st_rot);
        if (sim.pip) st.push(T().wb_st_pip);
        explainEl.textContent = st.length ? T().wb_exp_obj_stress(st) : T().wb_exp_obj_clean;
      } else {
        explainEl.textContent = sim.deflicker ? T().wb_exp_glob_def : (sim.pip ? T().wb_exp_glob_pip : T().wb_exp_glob_clean);
      }
    }

    let frameAcc = 0;
    function animPhysics() {
      frameAcc += 1;
      if (sim.playing && frameAcc % 4 === 0) {
        sim.t = (sim.t + 1) % 160;
        slider.value = sim.t;
        updateReadout();
      }

      // Smooth physical 180-degree spring rotation!
      const targetRot = sim.rot180 ? Math.PI : 0;
      sim.rotAngle = lerp(sim.rotAngle, targetRot, 0.14);

      // Deflicker scan wave sweep
      if (sim.deflicker) {
        sim.scanX = (sim.scanX + 0.012) % 1.25;
      } else {
        sim.scanX = -1;
      }

      const t = sim.t, d = carrier(t);
      let bgShift = sim.policy === "global" ? d : 0;
      let aShift = d, bShift = sim.policy === "object" ? -d : d;
      const rawMean = sim.policy === "global" ? d : 0;
      if (sim.deflicker) { bgShift -= rawMean; aShift -= rawMean; bShift -= rawMean; }
      const survives = sim.policy === "object" ? true : (!sim.deflicker && !sim.pip);

      // Render spatial canvas
      const W = 600, H = 350;
      sctx.save(); sctx.clearRect(0, 0, W, H);
      sctx.translate(W * 0.5, H * 0.5);
      sctx.rotate(sim.rotAngle);
      sctx.translate(-W * 0.5, -H * 0.5);

      const bgLum = Math.round(10 + bgShift * 14);
      const bgGrad = sctx.createRadialGradient(W * 0.5, H * 0.5, 24, W * 0.5, H * 0.5, 340);
      bgGrad.addColorStop(0, `rgb(${bgLum + 10}, ${bgLum + 16}, ${bgLum + 26})`);
      bgGrad.addColorStop(1, `rgb(${bgLum}, ${bgLum + 2}, ${bgLum + 7})`);
      sctx.fillStyle = bgGrad; sctx.fillRect(-100, -100, W + 200, H + 200);

      sctx.fillStyle = "rgba(255,255,255,0.08)";
      for (let x = 28; x < W; x += 36) for (let y = 28; y < H; y += 36) sctx.fillRect(x, y, 1.4, 1.4);

      const aB = Math.round(aShift * 26), bB = Math.round(bShift * 26);

      // Sleek Miniature Code-Rendered Card A (Spectral Telemetry Widget · Group A)
      sctx.save();
      sctx.shadowColor = `rgba(${clamp(56 + aB)}, ${clamp(228 + aB)}, ${clamp(210 + aB)}, ${aShift > 0 ? 0.38 : 0.16})`;
      sctx.shadowBlur = 24;
      roundRect(sctx, 48, 74, 232, 198, 16);
      const gA = sctx.createLinearGradient(48, 74, 280, 272);
      gA.addColorStop(0, `rgb(${clamp(16 + Math.round(aB * 0.45))}, ${clamp(34 + Math.round(aB * 0.7))}, ${clamp(42 + Math.round(aB * 0.65))})`);
      gA.addColorStop(1, `rgb(${clamp(10 + Math.round(aB * 0.3))}, ${clamp(20 + Math.round(aB * 0.5))}, ${clamp(28 + Math.round(aB * 0.5))})`);
      sctx.fillStyle = gA; sctx.fill();
      sctx.strokeStyle = `rgba(${clamp(76 + aB)}, ${clamp(232 + aB)}, ${clamp(214 + aB)}, ${aShift === 0 ? 0.35 : 0.78})`;
      sctx.lineWidth = 1.6; sctx.stroke();
      sctx.restore();

      // Miniature UI Header & Live Spectral Bars inside Card A
      sctx.fillStyle = `rgb(${clamp(82 + aB)}, ${clamp(236 + aB)}, ${clamp(218 + aB)})`;
      sctx.beginPath(); sctx.arc(66, 94, 3.8, 0, Math.PI * 2); sctx.fill();
      sctx.fillStyle = "rgba(236, 246, 255, 0.88)"; sctx.font = "600 11px Menlo, monospace"; sctx.textAlign = "left";
      sctx.fillText(LANG === "zh" ? "前景组 A · 频谱卡片" : "GROUP A · SPECTRUM", 77, 98);
      sctx.textAlign = "right";
      sctx.fillStyle = `rgb(${clamp(86 + aB)}, ${clamp(238 + aB)}, ${clamp(220 + aB)})`;
      sctx.fillText(aShift === 0 ? "Δ = 0" : (aShift > 0 ? "+Δ" : "−Δ"), 264, 98);
      for (let bi = 0; bi < 10; bi++) {
        const bh = 22 + Math.abs(Math.sin(t * 0.11 + bi * 0.65)) * 58;
        sctx.fillStyle = `rgba(${clamp(66 + aB)}, ${clamp(226 + aB)}, ${clamp(210 + aB)}, ${0.42 + (bi % 3) * 0.18})`;
        roundRect(sctx, 64 + bi * 20, 212 - bh, 12, bh, 3); sctx.fill();
      }
      // Subtle micro-waveform footer inside Card A
      sctx.strokeStyle = `rgba(${clamp(110 + aB)}, ${clamp(242 + aB)}, ${clamp(228 + aB)}, 0.78)`;
      sctx.lineWidth = 1.5; sctx.beginPath();
      for (let wx = 0; wx <= 196; wx += 4) {
        const wy = 242 + Math.sin(wx * 0.08 + t * 0.16) * 8;
        if (wx === 0) sctx.moveTo(66 + wx, wy); else sctx.lineTo(66 + wx, wy);
      }
      sctx.stroke();

      // Sleek Miniature Code-Rendered Card B (Vector Geometry Widget · Group B)
      sctx.save();
      sctx.shadowColor = `rgba(${clamp(118 + bB)}, ${clamp(138 + bB)}, ${clamp(255 + bB)}, ${bShift > 0 ? 0.38 : 0.16})`;
      sctx.shadowBlur = 24;
      roundRect(sctx, 320, 74, 232, 198, 16);
      const gB = sctx.createLinearGradient(320, 74, 552, 272);
      gB.addColorStop(0, `rgb(${clamp(20 + Math.round(bB * 0.45))}, ${clamp(24 + Math.round(bB * 0.5))}, ${clamp(48 + Math.round(bB * 0.75))})`);
      gB.addColorStop(1, `rgb(${clamp(12 + Math.round(bB * 0.3))}, ${clamp(14 + Math.round(bB * 0.35))}, ${clamp(30 + Math.round(bB * 0.55))})`);
      sctx.fillStyle = gB; sctx.fill();
      sctx.strokeStyle = `rgba(${clamp(128 + bB)}, ${clamp(148 + bB)}, ${clamp(255 + bB)}, ${bShift === 0 ? 0.35 : 0.78})`;
      sctx.lineWidth = 1.6; sctx.stroke();
      sctx.restore();

      // Miniature UI Header & Rotating Orbital Vector Diagram inside Card B
      sctx.fillStyle = `rgb(${clamp(132 + bB)}, ${clamp(156 + bB)}, ${clamp(255 + bB)})`;
      sctx.beginPath(); sctx.arc(338, 94, 3.8, 0, Math.PI * 2); sctx.fill();
      sctx.fillStyle = "rgba(236, 246, 255, 0.88)"; sctx.font = "600 11px Menlo, monospace"; sctx.textAlign = "left";
      sctx.fillText(LANG === "zh" ? "前景组 B · 向量卡片" : "GROUP B · VECTOR", 349, 98);
      sctx.textAlign = "right";
      sctx.fillStyle = `rgb(${clamp(142 + bB)}, ${clamp(162 + bB)}, ${clamp(255 + bB)})`;
      sctx.fillText(bShift === 0 ? "Δ = 0" : (bShift > 0 ? "+Δ" : "−Δ"), 536, 98);
      const cxB = 436, cyB = 184;
      for (let ri = 1; ri <= 3; ri++) {
        sctx.strokeStyle = `rgba(${clamp(132 + bB)}, ${clamp(154 + bB)}, ${clamp(255 + bB)}, ${0.18 + ri * 0.11})`;
        sctx.lineWidth = 1.2; sctx.beginPath(); sctx.arc(cxB, cyB, ri * 20, 0, Math.PI * 2); sctx.stroke();
      }
      // Rotating isometric hexagon + glowing nodes
      const rotH = t * 0.035;
      sctx.strokeStyle = `rgba(${clamp(158 + bB)}, ${clamp(178 + bB)}, ${clamp(255 + bB)}, 0.86)`;
      sctx.lineWidth = 1.8; sctx.beginPath();
      for (let k = 0; k < 6; k++) {
        const ang = rotH + k * (Math.PI / 3);
        const hx = cxB + Math.cos(ang) * 46, hy = cyB + Math.sin(ang) * 34;
        if (k === 0) sctx.moveTo(hx, hy); else sctx.lineTo(hx, hy);
      }
      sctx.closePath(); sctx.stroke();
      sctx.fillStyle = `rgb(${clamp(170 + bB)}, ${clamp(194 + bB)}, ${clamp(255 + bB)})`;
      sctx.beginPath(); sctx.arc(cxB + Math.cos(rotH) * 46, cyB + Math.sin(rotH) * 34, 4.5, 0, Math.PI * 2); sctx.fill();
      sctx.beginPath(); sctx.arc(cxB + Math.cos(rotH + Math.PI) * 46, cyB + Math.sin(rotH + Math.PI) * 34, 4.5, 0, Math.PI * 2); sctx.fill();

      sctx.fillStyle = "rgba(244,245,247,0.78)"; sctx.font = "500 12px -apple-system, sans-serif"; sctx.textAlign = "left";
      sctx.fillText(
        sim.policy === "object"
          ? (LANG === "zh" ? "纯色背景 · q = 0（零扰动）" : "Solid Backdrop · q = 0 (Untouched)")
          : (sim.deflicker ? (LANG === "zh" ? "去闪烁扫描波已抹除全局偏移" : "Deflicker Wave Stripped Global Shift") : (LANG === "zh" ? "背景随全帧 ±Δ 波动" : "Backdrop Shifted by ±Δ")),
        22, sim.pip ? 56 : 30
      );
      sctx.restore();

      // Animated Deflicker Scan Wave Beam
      if (sim.deflicker && sim.scanX >= 0 && sim.scanX <= 1.05) {
        const bx = sim.scanX * W;
        const sw = sctx.createLinearGradient(bx - 36, 0, bx + 12, 0);
        const col = sim.policy === "object" ? "76, 232, 214" : "255, 107, 91";
        sw.addColorStop(0, `rgba(${col}, 0)`);
        sw.addColorStop(0.8, `rgba(${col}, 0.24)`);
        sw.addColorStop(1, `rgba(${col}, 0.65)`);
        sctx.fillStyle = sw;
        sctx.fillRect(bx - 36, 0, 48, H);
      }

      if (sim.pip) {
        sctx.fillStyle = "rgba(5, 7, 12, 0.90)"; sctx.fillRect(0, 0, W, 36); sctx.fillRect(0, H - 44, W, 44);
        roundRect(sctx, W - 156, H - 104, 134, 48, 10);
        sctx.fillStyle = "rgba(255, 107, 91, 0.92)"; sctx.fill();
        sctx.fillStyle = "#080A10"; sctx.font = "600 11.5px -apple-system, sans-serif"; sctx.textAlign = "center";
        sctx.fillText(LANG === "zh" ? "静态 PiP 遮罩" : "Static PiP Inset", W - 89, H - 76);
      }

      // Dual Glowing Oscilloscope
      const OW = 600, OH = 252;
      octx.clearRect(0, 0, OW, OH);
      octx.fillStyle = "#04060B"; octx.fillRect(0, 0, OW, OH);

      const drawWave = (yMid, label, fn, color, glow, status) => {
        octx.strokeStyle = "rgba(255,255,255,0.08)"; octx.lineWidth = 1;
        octx.beginPath(); octx.moveTo(20, yMid); octx.lineTo(OW - 20, yMid); octx.stroke();
        octx.fillStyle = "rgba(244,245,247,0.58)"; octx.font = "500 11.5px -apple-system, sans-serif"; octx.textAlign = "left";
        octx.fillText(label, 20, yMid - 38);
        octx.textAlign = "right"; octx.fillStyle = color; octx.font = "600 11px Menlo, monospace";
        octx.fillText(status, OW - 20, yMid - 38);

        octx.save(); octx.shadowColor = glow; octx.shadowBlur = 12;
        octx.strokeStyle = color; octx.lineWidth = 2.2; octx.beginPath();
        for (let i = 0; i < 160; i++) {
          const x = 20 + (i / 159) * (OW - 40), y = yMid - fn(i) * 26;
          if (i === 0) octx.moveTo(x, y); else octx.lineTo(x, y);
        }
        octx.stroke(); octx.restore();

        const px = 20 + (t / 159) * (OW - 40);
        octx.strokeStyle = "rgba(255,255,255,0.45)"; octx.lineWidth = 1.2;
        octx.beginPath(); octx.moveTo(px, yMid - 32); octx.lineTo(px, yMid + 32); octx.stroke();
        octx.fillStyle = "#FFF"; octx.beginPath(); octx.arc(px, yMid - fn(t) * 26, 3.5, 0, Math.PI * 2); octx.fill();
      };

      drawWave(
        66,
        LANG === "zh" ? "全帧均值偏移 Δ̄(t)" : "Global Frame Mean Δ̄(t)",
        (i) => (sim.policy === "global" && !sim.deflicker ? carrier(i) : 0),
        sim.policy === "object" ? "#4CE8D6" : "#F5B84B",
        sim.policy === "object" ? "rgba(76,232,214,0.5)" : "rgba(245,184,75,0.45)",
        sim.policy === "object" ? (LANG === "zh" ? "0.00 静默抵消" : "0.00 CANCELED") : (sim.deflicker ? (LANG === "zh" ? "已被去闪烁抹平" : "STRIPPED") : (LANG === "zh" ? "±1.00 暴露" : "±1.00 EXPOSED"))
      );
      drawWave(
        186,
        LANG === "zh" ? "盲提取恢复载波" : "Blind Extracted Carrier",
        (i) => { if (sim.policy === "object") return carrier(i); if (sim.deflicker) return 0; if (sim.pip) return carrier(i) * 0.25; return carrier(i) * 0.85; },
        survives ? "#4CE8D6" : "#FF6B5B",
        survives ? "rgba(76,232,214,0.55)" : "rgba(255,107,91,0.55)",
        survives ? (LANG === "zh" ? "锁定 · GRAM 不变" : "LOCKED · GRAM INVARIANT") : (LANG === "zh" ? "载波崩溃" : "COLLAPSED")
      );

      requestAnimationFrame(animPhysics);
    }

    onLangChange(updateReadout);
    updateReadout();
    requestAnimationFrame(animPhysics);
  }

  /* -----------------------------------------------------------------------
     CHAPTER III — 30-SCENE ATTACK CINEMA & MATRIX
     ----------------------------------------------------------------------- */
  function initProof() {
    const sceneTabs = document.getElementById("arena-scene-tabs");
    const atkTabs = document.getElementById("arena-attack-tabs");
    const video = document.getElementById("arena-video");
    const psnrEl = document.getElementById("arena-psnr-readout");
    const hexEl = document.getElementById("arena-hex-readout");
    const titleEl = document.getElementById("arena-atk-title");
    const descEl = document.getElementById("arena-atk-desc");
    const scorecardEl = document.getElementById("arena-scorecard");

    const cinemaCard = document.getElementById("attack-cinema");
    const killerBtn = document.getElementById("matrix-killer-toggle");
    const KILLER_KEYS = new Set([
      "realesrgan_wash_crf28",
      "compressai_q3_crf28",
      "rot180_crf28",
      "hqdn3d_spatial_crf28",
      "pip_overlay_crf28",
    ]);

    const sceneKeys = Object.keys(DATA.arena);
    let curScene = sceneKeys[0], curAtkIdx = 0;
    let killerFocus = false;

    const getArenaIdxByKey = (k) => DATA.arena[curScene].attacks.findIndex((a) => a.key === k);

    sceneKeys.forEach((sk, idx) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "sbtn" + (idx === 0 ? " active" : "");
      btn.textContent = DATA.arena[sk].title.split("·")[0].trim();
      btn.addEventListener("click", () => {
        curScene = sk;
        sceneTabs.querySelectorAll(".sbtn").forEach((b, i) => b.classList.toggle("active", i === idx));
        renderArena();
      });
      sceneTabs.appendChild(btn);
    });

    function syncMatrixHighlight() {
      const curKey = DATA.arena[curScene].attacks[curAtkIdx]?.key;
      table.querySelectorAll("tbody tr[data-atk-key]").forEach((tr) => {
        tr.classList.toggle("synced-row", tr.dataset.atkKey === curKey);
      });
    }

    function jumpToAttackClip(atkKey) {
      const idx = getArenaIdxByKey(atkKey);
      if (idx < 0) return;
      curAtkIdx = idx;
      renderArena();
      cinemaCard?.scrollIntoView({ behavior: "smooth", block: "center" });
    }

    function renderArena() {
      atkTabs.innerHTML = "";
      DATA.arena[curScene].attacks.forEach((atk, idx) => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "atk-pill" + (idx === curAtkIdx ? " active" : "");
        btn.textContent = atk.label;
        btn.addEventListener("click", () => { curAtkIdx = idx; renderArena(); });
        atkTabs.appendChild(btn);
      });
      const atk = DATA.arena[curScene].attacks[curAtkIdx];
      if (video.getAttribute("src") !== atk.video) {
        video.setAttribute("src", atk.video); video.load(); video.play().catch(() => {});
      }
      psnrEl.textContent = `PSNR ${atk.psnr.toFixed(2)} dB`;
      hexEl.textContent = `0x${(atk.payload_hex || "—").toUpperCase()}`;
      titleEl.textContent = atk.label;
      descEl.textContent = T().arena_atk_descs[atk.key] || atk.desc;

      scorecardEl.innerHTML = "";
      atk.scores.forEach((s) => {
        const cls = s.verified ? "verified" : (s.detected ? "errors" : "fail");
        const lbl = s.verified ? T().sc_verified : (s.detected ? T().sc_errors : T().sc_fail);
        const pct = (s.matched_bits / s.total_bits) * 100;
        const row = document.createElement("div"); row.className = "sc-row" + (s.key === "unified" ? " primary" : "");
        row.innerHTML =
          `<div class="sc-name">${s.name}${s.known_payload ? "*" : ""}</div>` +
          `<div class="sc-track"><div class="sc-fill ${cls}" style="width:${pct.toFixed(1)}%"></div></div>` +
          `<div class="sc-bits">${s.matched_bits}/${s.total_bits}${T().sc_bits}</div>` +
          `<div class="sc-badge ${cls}">${lbl}</div>`;
        scorecardEl.appendChild(row);
      });
      syncMatrixHighlight();
    }

    const sliceTabs = document.getElementById("matrix-slice-tabs");
    const table = document.getElementById("heat-table");
    const inspector = document.getElementById("matrix-inspector");
    const sliceKeys = ["all", "glm", "qwen", "manim"];
    let curSlice = "all", lastInspect = null;

    function syncKillerBtn() {
      if (!killerBtn) return;
      killerBtn.classList.toggle("active", killerFocus);
      killerBtn.textContent = killerFocus ? T().mat_killer_on : T().mat_killer_btn;
      table.classList.toggle("killer-focus", killerFocus);
    }
    killerBtn?.addEventListener("click", () => {
      killerFocus = !killerFocus;
      syncKillerBtn();
    });

    function buildSliceTabs() {
      sliceTabs.innerHTML = "";
      sliceKeys.forEach((sk) => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "sbtn" + (sk === curSlice ? " active" : "");
        btn.textContent = T().slices[sk];
        btn.addEventListener("click", () => { curSlice = sk; lastInspect = null; buildSliceTabs(); renderTable(); });
        sliceTabs.appendChild(btn);
      });
    }

    function heatStyle(r) {
      if (r >= 0.90) return { bg: "rgba(76, 232, 214, 0.24)", fg: "#E8FFFC" };
      if (r >= 0.75) return { bg: "rgba(76, 232, 214, 0.14)", fg: "#C6F5EF" };
      if (r >= 0.50) return { bg: "rgba(116, 156, 255, 0.12)", fg: "#CEDAF7" };
      if (r >= 0.20) return { bg: "rgba(245, 184, 75, 0.14)", fg: "#F5D596" };
      return { bg: "rgba(255, 107, 91, 0.12)", fg: "#F59C92" };
    }

    function showInspect(rIdx, mk) {
      lastInspect = { rIdx, mk };
      const sl = DATA.stress30[curSlice], r = sl.rows[rIdx], c = r.cells[mk];
      const mName = DATA.methods.find((x) => x.key === mk).name;
      const fv = DATA.flatvar[mk], sig = DATA.sign_tests[mk];
      const fmtP = (p) => (p < 1e-4 ? p.toExponential(2) : p.toFixed(4));
      const sigTxt = sig ? T().mat_sign_txt(sig.wins, sig.losses, sig.ties, fmtP(sig.p)) : T().mat_ref_method;
      const psnrTxt = c.psnr !== null ? ` · PSNR ${c.psnr} dB` : "";
      const hasClip = getArenaIdxByKey(r.key) >= 0;
      const btnHtml = hasClip ? `<button type="button" class="watch-clip-btn" data-watch="${r.key}">${T().mat_watch_clip}</button>` : "";
      inspector.innerHTML = T().mat_inspect(mName, r.label, T().slices[curSlice], c.verified, c.n, c.detected, c.bit_acc, psnrTxt, fv, sigTxt) + btnHtml;
      inspector.querySelector(".watch-clip-btn")?.addEventListener("click", (e) => jumpToAttackClip(e.currentTarget.dataset.watch));
    }

    function renderTable() {
      const sl = DATA.stress30[curSlice];
      const curKey = DATA.arena[curScene].attacks[curAtkIdx]?.key;
      let html = `<thead><tr><th>${T().mat_atk_col} (n = ${sl.n})</th>`;
      DATA.methods.forEach((m) => { html += `<th class="${m.key === "unified" ? "rm-col" : ""}">${m.name}</th>`; });
      html += "</tr></thead><tbody>";
      sl.rows.forEach((row, rIdx) => {
        const hasClip = getArenaIdxByKey(row.key) >= 0;
        const isKiller = KILLER_KEYS.has(row.key);
        const cls = [hasClip ? "has-clip" : "", isKiller ? "killer-row" : "routine-row", row.key === curKey ? "synced-row" : ""].filter(Boolean).join(" ");
        const dot = hasClip ? `<span class="clip-dot" aria-hidden="true">▶</span>` : "";
        html += `<tr class="${cls}" data-atk-key="${row.key}"><td class="atk-cell" data-atk-key="${row.key}">${dot}${row.label}</td>`;
        DATA.methods.forEach((m) => {
          const c = row.cells[m.key], st = heatStyle(c.verified / c.n);
          html += `<td class="val-cell" data-r="${rIdx}" data-m="${m.key}" style="background:${st.bg};color:${st.fg}">${c.verified}/${c.n}</td>`;
        });
        html += "</tr>";
      });
      html += `<tr class="total-row"><td>${T().mat_tot_col} (/${sl.n * 11})</td>`;
      DATA.methods.forEach((m) => {
        const tot = sl.totals[m.key];
        html += `<td class="${m.key === "unified" ? "rm-col" : ""}">${tot.verified}/${tot.total}</td>`;
      });
      html += "</tr></tbody>";
      table.innerHTML = html;

      table.querySelectorAll("tr.has-clip td.atk-cell").forEach((td) => {
        td.addEventListener("click", () => jumpToAttackClip(td.dataset.atkKey));
      });
      table.querySelectorAll(".val-cell").forEach((cell) => {
        const h = () => showInspect(Number(cell.dataset.r), cell.dataset.m);
        cell.addEventListener("mouseenter", h);
        cell.addEventListener("click", h);
      });
      syncKillerBtn();
      if (lastInspect) showInspect(lastInspect.rIdx, lastInspect.mk);
      else inspector.textContent = T().mat_hint;
    }

    onLangChange(() => { renderArena(); buildSliceTabs(); renderTable(); syncKillerBtn(); });
    renderArena(); buildSliceTabs(); renderTable(); syncKillerBtn();
  }

  /* -----------------------------------------------------------------------
     CHAPTER IV — SYSTEMS, ABLATION, CUDA SPEED & E2E
     ----------------------------------------------------------------------- */
  function initSystems() {
    const objSw = document.getElementById("abl-obj-toggle");
    const clkSw = document.getElementById("abl-clk-toggle");
    const readout = document.getElementById("ablation-readout");
    const deltaNote = document.getElementById("ablation-delta-note");

    function renderAblation() {
      const color = objSw.checked ? "object" : "global";
      const clock = clkSw.checked ? "on" : "off";
      const a = DATA.ablation[`${color}_ch1_${clock}`];
      const g = DATA.ablation[`global_ch1_${clock}`];
      const isObj = color === "object";
      readout.innerHTML =
        `<div class="abl-box"><div class="abl-k">${T().abl_m1}</div><div class="abl-v ${isObj ? "good" : ""}">${a.psnr_cm.toFixed(2)} dB</div></div>` +
        `<div class="abl-box"><div class="abl-k">${T().abl_m2}</div><div class="abl-v ${isObj && clock === "off" ? "good" : ""}">${a.psnr_nom.toFixed(2)} dB</div></div>` +
        `<div class="abl-box"><div class="abl-k">${T().abl_m3}</div><div class="abl-v ${isObj ? "good" : "warn"}">${a.bg_dtlab.toFixed(4)}</div></div>` +
        `<div class="abl-box"><div class="abl-k">${T().abl_m4}</div><div class="abl-v ${a.deflicker >= 6 ? "good" : "warn"}">${a.deflicker}/${a.n}</div></div>`;
      const dPsnr = (a.psnr_cm - g.psnr_cm).toFixed(2);
      deltaNote.textContent = isObj ? T().abl_note_obj(clock.toUpperCase(), dPsnr, a.deflicker) : T().abl_note_glob(clock.toUpperCase(), a.bg_dtlab.toFixed(4));
    }
    objSw.addEventListener("change", renderAblation);
    clkSw.addEventListener("change", renderAblation);

    const speedTabs = document.getElementById("speed-mode-tabs");
    const speedChart = document.getElementById("speed-chart");
    const speedStory = document.getElementById("speed-story");
    let speedMode = "sym";

    function renderSpeed() {
      const sp = DATA.speed;
      let bars = [];
      if (speedMode === "fixed") {
        speedStory.textContent = T().sp_story_fixed;
        bars = [
          { lbl: "0.95×", v: 0, n: 30, cls: "dim", note: "—" },
          { lbl: "1.03×", v: 0, n: 30, cls: "dim", note: "—" },
          { lbl: "1.05×", v: 0, n: 30, cls: "warn", note: "0/30" },
          { lbl: "1.08×", v: 0, n: 30, cls: "dim", note: "—" },
        ];
      } else if (speedMode === "asym") {
        speedStory.textContent = T().sp_story_asym;
        bars = [
          { lbl: "0.95×", v: 0, n: 30, cls: "dim", note: "—" },
          { lbl: "1.03×", v: 0, n: 30, cls: "dim", note: "—" },
          { lbl: "1.05×", v: sp.asym_4095.verified, n: 30, cls: "warn", note: LANG === "zh" ? "14 触顶" : "14 capped" },
          { lbl: "1.08×", v: 0, n: 30, cls: "dim", note: "—" },
        ];
      } else {
        speedStory.textContent = T().sp_story_sym;
        bars = sp.unseen_speeds.map((u) => ({ lbl: u.speed, v: u.verified, n: u.n, cls: "", note: `MAE ${u.mae.toFixed(4)}` }));
      }
      speedChart.innerHTML = "";
      bars.forEach((b) => {
        const h = Math.max(8, Math.round((b.v / b.n) * 70));
        const col = document.createElement("div"); col.className = "sp-col";
        col.innerHTML =
          `<div class="sp-num">${b.cls === "dim" ? "—" : `${b.v}/${b.n}`}</div>` +
          `<div class="sp-well"><div class="sp-bar ${b.cls}" style="height:${b.cls === "dim" ? 6 : h}px"></div></div>` +
          `<div class="sp-lbl">${b.lbl}</div><div class="sp-mae">${b.note}</div>`;
        speedChart.appendChild(col);
      });
    }
    speedTabs.querySelectorAll(".sp-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        speedMode = btn.dataset.speedMode;
        speedTabs.querySelectorAll(".sp-btn").forEach((b) => b.classList.toggle("active", b === btn));
        renderSpeed();
      });
    });

    const e2eEl = document.getElementById("e2e-list"), minLog = Math.log10(15), maxLog = Math.log10(1300);
    function renderE2E() {
      e2eEl.innerHTML = "";
      DATA.e2e.forEach((row) => {
        const pct = Math.max(10, Math.min(100, ((Math.log10(row.sec) - minLog) / (maxLog - minLog)) * 100));
        const isRM = row.name === "RenderMark", isClean = row.name.startsWith("Clean");
        let name = row.name, tag = row.tag;
        if (LANG === "zh") {
          if (isClean) { name = "干净渲染（无水印）"; tag = "基准线"; }
          else if (isRM) { tag = "+6.85 毫秒/帧（实测）"; }
          else { tag = tag.replace("slower (est.)", "更慢（估算）"); }
        }
        const el = document.createElement("div"); el.className = "e2e-row";
        el.innerHTML =
          `<div class="e2e-name ${isRM ? "rm" : ""}">${name}<span class="e2e-subtag">${tag}</span></div>` +
          `<div class="e2e-track"><div class="e2e-fill ${isRM ? "rm" : (isClean ? "clean" : "")}" style="width:${pct.toFixed(1)}%"></div></div>` +
          `<div class="e2e-sec">${row.sec.toFixed(2)} s</div>`;
        e2eEl.appendChild(el);
      });
    }

    onLangChange(() => { renderAblation(); renderSpeed(); renderE2E(); });
    renderAblation(); renderSpeed(); renderE2E();
  }

  function initCopy() {
    const wire = (btnId, codeId, key) => {
      const btn = document.getElementById(btnId), code = document.getElementById(codeId);
      btn.addEventListener("click", () => {
        navigator.clipboard?.writeText(code.textContent).then(() => {
          btn.textContent = T().copied;
          setTimeout(() => { btn.textContent = T()[key]; }, 1600);
        }).catch(() => {});
      });
    };
    wire("copy-bibtex", "bibtex-code", "copy_bib");
    wire("copy-cli", "cli-code", "copy_cli");
  }

  function initFrontier3D() {
    const section = document.getElementById("frontier-3d");
    if (!section) return;

    const ATTACK_KEYS = [
      "showcase_crf17_audio",
      "crf28",
      "hevc_crf30",
      "rot180_crf28",
      "hqdn3d_spatial_crf28",
      "pip_overlay_crf28",
      "deflicker_crf28",
      "crop10_480p_crf28",
    ];
    const DEMOS = [
      { id: "5", vidId: "f3d-vid-5", gridId: "f3d-attacks-5", readId: "f3d-readout-5", defaultZ: 3.8419, defaultBits: 32, overrides: { pip_overlay_crf28: { z: 3.8419, bits: 28 } }, branch: "global" },
      { id: "6", vidId: "f3d-vid-6", gridId: "f3d-attacks-6", readId: "f3d-readout-6", defaultZ: 3.8419, defaultBits: 32, overrides: {}, branch: "global" },
      { id: "7", vidId: "f3d-vid-7", gridId: "f3d-attacks-7", readId: "f3d-readout-7", defaultZ: 3.8419, defaultBits: 32, overrides: { pip_overlay_crf28: { z: 3.8419, bits: 14 } }, branch: "global" },
      { id: "8", vidId: "f3d-vid-8", gridId: "f3d-attacks-8", readId: "f3d-readout-8", defaultZ: 3.8419, defaultBits: 32, overrides: {}, branch: "global" },
      {
        id: "9", vidId: "f3d-vid-9", gridId: "f3d-attacks-9", readId: "f3d-readout-9", defaultZ: 3.2972, defaultBits: 32,
        overrides: {
          hevc_crf30: { z: 2.8147, bits: 32 },
          hqdn3d_spatial_crf28: { z: 2.7555, bits: 32 },
          pip_overlay_crf28: { z: 3.0973, bits: 32 },
          crop10_480p_crf28: { z: 2.8856, bits: 32 },
        },
        branch: "object",
      },
      { id: "10", vidId: "f3d-vid-10", gridId: "f3d-attacks-10", readId: "f3d-readout-10", defaultZ: 3.2972, defaultBits: 32, overrides: {}, branch: "object" },
      { id: "1", vidId: "f3d-vid-1", gridId: "f3d-attacks-1", readId: "f3d-readout-1", defaultZ: 3.8419, defaultBits: 32, overrides: {}, branch: "global" },
      { id: "2", vidId: "f3d-vid-2", gridId: "f3d-attacks-2", readId: "f3d-readout-2", defaultZ: 3.8419, defaultBits: 32, overrides: {}, branch: "global" },
      { id: "3", vidId: "f3d-vid-3", gridId: "f3d-attacks-3", readId: "f3d-readout-3", defaultZ: 3.8419, defaultBits: 32, overrides: {}, branch: "global" },
      { id: "4", vidId: "f3d-vid-4", gridId: "f3d-attacks-4", readId: "f3d-readout-4", defaultZ: 3.8419, defaultBits: 32, overrides: { pip_overlay_crf28: { z: 3.6683, bits: 18 } }, branch: "global" },
    ];
    const activeAtk = Object.fromEntries(DEMOS.map((d) => [d.id, "showcase_crf17_audio"]));
    const videos = DEMOS.map((d) => document.getElementById(d.vidId)).filter(Boolean);

    // Engine filter pills (All 10 / Three.js WebGL / Blender 3D / HTML & Manim)
    const filterWrap = document.getElementById("f3d-filter-tabs");
    if (filterWrap) {
      filterWrap.addEventListener("click", (e) => {
        const btn = e.target.closest("button[data-engine]");
        if (!btn) return;
        const eng = btn.dataset.engine;
        filterWrap.querySelectorAll("button[data-engine]").forEach((b) => b.classList.toggle("active", b === btn));
        section.querySelectorAll(".f3d-card[data-engine]").forEach((card) => {
          const show = eng === "all" || card.dataset.engine === eng;
          card.style.display = show ? "" : "none";
          if (!show) {
            const v = card.querySelector("video");
            if (v && !v.paused) v.pause();
          }
        });
        syncBtnLabels();
      });
    }

    function syncBtnLabels() {
      section.querySelectorAll(".f3d-play-btn").forEach((btn) => {
        const v = document.getElementById(btn.dataset.vid);
        if (!v) return;
        btn.textContent = v.paused ? T().f3d_play : T().f3d_pause;
      });
      section.querySelectorAll(".f3d-audio-btn").forEach((btn) => {
        const v = document.getElementById(btn.dataset.vid);
        if (!v) return;
        const live = !v.muted;
        btn.classList.toggle("is-live", live);
        btn.textContent = live ? T().f3d_mute : T().f3d_unmute;
      });
    }

    function renderAttackGrids() {
      const names = T().f3d_atk_names || {};
      const descs = T().f3d_atk_descs || {};
      DEMOS.forEach((d) => {
        const grid = document.getElementById(d.gridId);
        const read = document.getElementById(d.readId);
        if (!grid || !read) return;
        const cur = activeAtk[d.id];
        grid.innerHTML = "";
        ATTACK_KEYS.forEach((ak) => {
          const ov = (d.overrides && d.overrides[ak]) || null;
          const zVal = ov ? ov.z : d.defaultZ;
          const bVal = ov ? ov.bits : d.defaultBits;
          const btn = document.createElement("button");
          btn.type = "button";
          btn.className = "f3d-atk-chip" + (ak === cur ? " active" : "");
          btn.innerHTML = `<span>${names[ak] || ak}</span><strong>${bVal}/32 ✓</strong>`;
          const select = () => {
            activeAtk[d.id] = ak;
            grid.querySelectorAll(".f3d-atk-chip").forEach((c) => c.classList.toggle("active", c === btn));
            read.innerHTML = T().f3d_readout(names[ak] || ak, descs[ak] || "", zVal, bVal, d.branch);
          };
          btn.addEventListener("mouseenter", select);
          btn.addEventListener("click", select);
          grid.appendChild(btn);
        });
        const curOv = (d.overrides && d.overrides[cur]) || null;
        read.innerHTML = T().f3d_readout(names[cur] || cur, descs[cur] || "", curOv ? curOv.z : d.defaultZ, curOv ? curOv.bits : d.defaultBits, d.branch);
      });
      syncBtnLabels();
    }

    section.querySelectorAll(".f3d-play-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const v = document.getElementById(btn.dataset.vid);
        if (!v) return;
        if (v.paused) { v.play().catch(() => {}); } else { v.pause(); }
        syncBtnLabels();
      });
    });

    section.querySelectorAll(".f3d-audio-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const v = document.getElementById(btn.dataset.vid);
        if (!v) return;
        const willUnmute = v.muted;
        videos.forEach((other) => { if (other !== v) other.muted = true; });
        v.muted = !willUnmute;
        if (willUnmute && v.paused) { v.play().catch(() => {}); }
        syncBtnLabels();
      });
    });

    videos.forEach((v) => {
      v.addEventListener("play", syncBtnLabels);
      v.addEventListener("pause", syncBtnLabels);
      v.addEventListener("volumechange", syncBtnLabels);
    });

    if ("IntersectionObserver" in window) {
      const io = new IntersectionObserver(
        (entries) => {
          entries.forEach((en) => {
            videos.forEach((v) => {
              if (en.isIntersecting) {
                v.play().catch(() => {});
              } else {
                v.pause();
              }
            });
          });
        },
        { threshold: 0.15 }
      );
      io.observe(section);
    }

    onLangChange(renderAttackGrids);
    renderAttackGrids();
  }

  initSurfaceFeel();
  initMonumentalOpening();
  initFrontier3D();
  initBlindDuel();
  initPhysicsLab();
  initProof();
  initSystems();
  initCopy();
  if (typeof window.initV6PhysicsSanctuary === "function") {
    window.initV6PhysicsSanctuary(document.getElementById("sanctuary"), document.getElementById("sanctuary-canvas"));
  }
  applyLanguage(LANG);
})();
