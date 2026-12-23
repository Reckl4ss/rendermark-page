/* =========================================================================
   RenderMark v6.2 — Unified Dark-Obsidian WebGL Cinema Engine
     1) Welcome Hero (#opening): Option C — GLSL Raymarched Liquid Obsidian
        Ferrofluid Orb (silky C-infinity smooth black-chrome liquid mercury,
        mouse magnetic droplet fusion, thin-film teal/cobalt iridescence,
        seamless scroll pull-back into the 20x Optical Microscope monolith!)
     2) Integrated #01 Magnetic 3D Rigid-Body Boundary Cluster (Dark Obsidian
        + Brushed Titanium + Electric Cobalt/Teal Glass, embedded seamlessly
        inside the dark Systems chapter—zero jarring white footer break!)
   ========================================================================= */
(function () {
  "use strict";

  const clamp = (x, a, b) => Math.max(a, Math.min(b, x));
  const lerp = (a, b, t) => a + (b - a) * t;
  const smoothstep = (e0, e1, x) => {
    const t = clamp((x - e0) / (e1 - e0), 0, 1);
    return t * t * (3 - 2 * t);
  };
  function mulberry32(seed) {
    let a = seed >>> 0;
    return function () {
      a |= 0; a = (a + 0x6D2B79F5) | 0;
      let t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  /* -----------------------------------------------------------------------
     1. WELCOME HERO: Option C — GLSL Raymarched Liquid Obsidian Ferrofluid
     ----------------------------------------------------------------------- */
  window.createV6MuseumOpening = function (canvas) {
    if (!canvas) return null;
    const gl = canvas.getContext("webgl", {
      alpha: false,
      antialias: false,
      depth: false,
      preserveDrawingBuffer: true,
      powerPreference: "high-performance",
    });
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
      uniform vec2 u_mouse;

      float smin(float a, float b, float k) {
        float h = clamp(0.5 + 0.5 * (b - a) / k, 0.0, 1.0);
        return mix(b, a, h) - k * h * (1.0 - h);
      }

      mat2 rot2(float a) {
        float c = cos(a), s = sin(a);
        return mat2(c, -s, s, c);
      }

      float map(vec3 p) {
        vec3 q = p;
        q.xz *= rot2(u_time * 0.18 + u_mouse.x * 0.45);
        q.yz *= rot2(u_time * 0.13 - u_mouse.y * 0.35);

        // Smooth C-infinity ferrofluid organic surface undulation
        float wave =
          sin(q.x * 2.9 + u_time * 0.72) * cos(q.y * 2.7 - u_time * 0.58) * sin(q.z * 3.0 + u_time * 0.64) * 0.24 +
          sin(q.x * 5.8 - q.y * 5.1 + u_time * 1.15) * 0.052;

        float expand = 1.0 + u_scroll * 0.28;
        float d = length(q) - (1.44 * expand) - wave;

        // Orbiting liquid mercury droplets smoothly fusing via smin
        vec3 d1 = vec3(
          cos(u_time * 0.52) * 1.52 + u_mouse.x * 0.55,
          sin(u_time * 0.68) * 0.85 + u_mouse.y * 0.45,
          sin(u_time * 0.44) * 0.45 + 0.25
        );
        vec3 d2 = vec3(
          -cos(u_time * 0.46 + 1.2) * 1.48,
          -sin(u_time * 0.58 + 0.8) * 0.78,
          cos(u_time * 0.50) * 0.48 + 0.32
        );
        // Cursor-attracted magnetic droplet!
        vec3 dMouse = vec3(u_mouse.x * 1.95, u_mouse.y * 1.15, 0.42);

        d = smin(d, length(p - d1) - 0.52, 0.58);
        d = smin(d, length(p - d2) - 0.58, 0.60);
        d = smin(d, length(p - dMouse) - 0.46, 0.62);
        return d;
      }

      vec3 calcNormal(vec3 p) {
        vec2 e = vec2(0.003, -0.003);
        return normalize(
          e.xyy * map(p + e.xyy) +
          e.yyx * map(p + e.yyx) +
          e.yxy * map(p + e.yxy) +
          e.xxx * map(p + e.xxx)
        );
      }

      vec3 envLight(vec3 r) {
        vec3 bg = mix(vec3(0.010, 0.015, 0.030), vec3(0.036, 0.065, 0.135), clamp(r.y * 0.5 + 0.5, 0.0, 1.0));
        float l1 = pow(max(0.0, dot(r, normalize(vec3(-0.76, 0.54, 0.36)))), 14.0);
        float l2 = pow(max(0.0, dot(r, normalize(vec3( 0.82, -0.22, 0.52)))), 10.0);
        float l3 = pow(max(0.0, dot(r, normalize(vec3( 0.05, 0.92, 0.38)))), 22.0);
        float l4 = pow(max(0.0, dot(r, normalize(vec3(-0.38, -0.82, 0.42)))), 12.0);
        bg += vec3(0.26, 0.94, 0.86) * l1 * 1.95; // RenderMark teal studio strip
        bg += vec3(0.18, 0.44, 1.00) * l2 * 2.25; // Electric cobalt studio strip
        bg += vec3(0.95, 0.98, 1.00) * l3 * 1.75; // Overhead softbox specular
        bg += vec3(0.62, 0.38, 1.00) * l4 * 1.05; // Subtle violet-amber bounce
        return bg;
      }

      void main() {
        vec2 uv = (gl_FragCoord.xy - 0.5 * u_res) / u_res.y;
        // Seamless obsidian void (#05070C) with subtle optical radial halo
        vec3 voidCol = vec3(0.0196, 0.0275, 0.0471);
        vec3 col = voidCol;
        float haloFade = 1.0 - smoothstep(0.32, 0.78, u_scroll) * 0.55;
        col += vec3(0.035, 0.12, 0.24) * exp(-dot(uv, uv) * 3.0) * 0.52 * haloFade;

        // Camera smoothly pulls back as the 20x Microscope monolith rises!
        float camZ = mix(4.65, 7.60, smoothstep(0.06, 0.72, u_scroll));
        float camY = mix(0.0, -0.45, smoothstep(0.12, 0.72, u_scroll));
        vec3 ro = vec3(u_mouse.x * 0.18, camY + u_mouse.y * 0.12, camZ);
        vec3 rd = normalize(vec3(uv, -1.65));

        float t = 0.0;
        bool hit = false;
        for (int i = 0; i < 68; i++) {
          float d = map(ro + rd * t);
          if (d < 0.0018) { hit = true; break; }
          if (t > 11.5) break;
          t += d * 0.88;
        }

        if (hit) {
          vec3 p = ro + rd * t;
          vec3 N = calcNormal(p);
          vec3 V = -rd;
          vec3 R = reflect(-V, N);
          float fres = pow(1.0 - max(0.0, dot(N, V)), 3.1);
          vec3 refl = envLight(R);
          vec3 irid = 0.5 + 0.5 * cos(6.2831 * (fres * 1.25 + vec3(0.50, 0.62, 0.78)));
          vec3 orbCol = mix(vec3(0.015, 0.022, 0.042), refl, 0.28 + 0.72 * fres);
          orbCol += irid * fres * 0.46;
          // Softly dim the orb behind the rising 20x Microscope so specimen stays razor-clear
          float orbVis = 1.0 - smoothstep(0.32, 0.72, u_scroll) * 0.68;
          col = mix(col, orbCol, orbVis);
        }

        // Subtle filmic tone map keeping #05070C black floor exact
        col = col / (col + vec3(0.84));
        col = pow(max(col, 0.0), vec3(0.90));
        col = mix(voidCol, col, 1.0 - smoothstep(0.68, 0.96, u_scroll) * 0.55);
        gl_FragColor = vec4(col, 1.0);
      }
    `;

    function compile(type, src) {
      const s = gl.createShader(type);
      gl.shaderSource(s, src);
      gl.compileShader(s);
      return s;
    }
    const prog = gl.createProgram();
    gl.attachShader(prog, compile(gl.VERTEX_SHADER, vsSrc));
    gl.attachShader(prog, compile(gl.FRAGMENT_SHADER, fsSrc));
    gl.linkProgram(prog);
    gl.useProgram(prog);

    const buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
    const loc = gl.getAttribLocation(prog, "a_pos");
    gl.enableVertexAttribArray(loc);
    gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);

    const uRes = gl.getUniformLocation(prog, "u_res");
    const uTime = gl.getUniformLocation(prog, "u_time");
    const uScroll = gl.getUniformLocation(prog, "u_scroll");
    const uMouse = gl.getUniformLocation(prog, "u_mouse");

    let tMX = 0, tMY = 0, sMX = 0, sMY = 0;
    window.addEventListener("pointermove", (e) => {
      tMX = (e.clientX / Math.max(1, window.innerWidth) - 0.5) * 2.0;
      tMY = -(e.clientY / Math.max(1, window.innerHeight) - 0.5) * 2.0;
    }, { passive: true });

    function resize() {
      // Cap DPR at 1.25 for silky 60-120fps GLSL raymarching on Retina screens!
      const dpr = Math.min(window.devicePixelRatio || 1, 1.25);
      const w = canvas.clientWidth || window.innerWidth;
      const h = canvas.clientHeight || window.innerHeight;
      const nw = Math.max(1, Math.round(w * dpr));
      const nh = Math.max(1, Math.round(h * dpr));
      if (canvas.width !== nw || canvas.height !== nh) {
        canvas.width = nw;
        canvas.height = nh;
      }
    }
    resize();
    window.addEventListener("resize", resize, { passive: true });

    return {
      render(p, t) {
        resize();
        sMX = lerp(sMX, tMX, 0.08);
        sMY = lerp(sMY, tMY, 0.08);
        gl.viewport(0, 0, canvas.width, canvas.height);
        gl.useProgram(prog);
        gl.uniform2f(uRes, canvas.width, canvas.height);
        gl.uniform1f(uTime, t);
        gl.uniform1f(uScroll, p);
        gl.uniform2f(uMouse, sMX, sMY);
        gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
      },
    };
  };

  /* -----------------------------------------------------------------------
     2. INTEGRATED #01 DARK-OBSIDIAN MAGNETIC 3D OBJECT BOUNDARY CLUSTER
        Embedded seamlessly inside the dark Systems chapter (zero white break!)
        44 rigid bodies in satin obsidian, brushed titanium & cobalt/teal glass.
     ----------------------------------------------------------------------- */
  window.initV6PhysicsSanctuary = function (sectionEl, canvasEl) {
    if (typeof THREE === "undefined" || !sectionEl || !canvasEl) return;

    const rng = mulberry32(2026);
    const renderer = new THREE.WebGLRenderer({
      canvas: canvasEl,
      antialias: true,
      alpha: false,
      powerPreference: "high-performance",
      preserveDrawingBuffer: true,
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.18;

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x05070c);
    const cam = new THREE.PerspectiveCamera(34, 1, 0.1, 100);
    cam.position.set(0, 0.1, 13.4);

    // Procedural PMREM studio environment so obsidian & titanium catch razor-crisp teal/cobalt reflections!
    const pmrem = new THREE.PMREMGenerator(renderer);
    const envScene = new THREE.Scene();
    envScene.background = new THREE.Color(0x090f1d);
    const addPanel = (x, y, z, w, h, hex, mul) => {
      const m = new THREE.Mesh(
        new THREE.PlaneGeometry(w, h),
        new THREE.MeshBasicMaterial({ color: new THREE.Color(hex).multiplyScalar(mul), side: THREE.DoubleSide })
      );
      m.position.set(x, y, z);
      m.lookAt(0, 0, 0);
      envScene.add(m);
    };
    addPanel(-14, 8, 8, 18, 10, 0x4ce8d6, 3.6);
    addPanel(14, -4, 10, 18, 10, 0x2e64ff, 4.4);
    addPanel(4, 16, 4, 20, 12, 0xffffff, 2.2);
    scene.environment = pmrem.fromScene(envScene, 0.04).texture;
    pmrem.dispose();

    scene.add(new THREE.HemisphereLight(0x88c8ff, 0x0b1020, 0.85));
    const key = new THREE.DirectionalLight(0xffffff, 1.45);
    key.position.set(8, 10, 12);
    scene.add(key);
    const rim = new THREE.DirectionalLight(0x4ce8d6, 1.9);
    rim.position.set(-10, -4, 8);
    scene.add(rim);
    const pt = new THREE.PointLight(0x2858ff, 3.0, 24);
    pt.position.set(3.2, 1.0, 5.5);
    scene.add(pt);

    const matObs  = new THREE.MeshStandardMaterial({ color: 0x141926, roughness: 0.18, metalness: 0.86 });
    const matTit  = new THREE.MeshStandardMaterial({ color: 0x98aec8, roughness: 0.22, metalness: 0.92 });
    const matCob  = new THREE.MeshStandardMaterial({ color: 0x2256ff, roughness: 0.16, metalness: 0.35, emissive: 0x0b2278, emissiveIntensity: 0.55 });
    const matTeal = new THREE.MeshStandardMaterial({ color: 0x3cdcc8, roughness: 0.14, metalness: 0.25, emissive: 0x0b5850, emissiveIntensity: 0.62 });

    const boxG = new THREE.BoxGeometry(0.96, 0.96, 0.96);
    const sphG = new THREE.SphereGeometry(0.58, 28, 28);
    const torG = new THREE.TorusGeometry(0.46, 0.18, 16, 32);

    function makeCross(mat) {
      const g = new THREE.Group();
      g.add(
        new THREE.Mesh(new THREE.BoxGeometry(1.16, 0.32, 0.32), mat),
        new THREE.Mesh(new THREE.BoxGeometry(0.32, 1.16, 0.32), mat),
        new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.32, 1.16), mat)
      );
      return g;
    }

    const bodies = [];
    for (let i = 0; i < 44; i++) {
      const mPick = i % 7 === 0 ? matTeal : (i % 4 === 0 ? matCob : (i % 3 === 0 ? matTit : matObs));
      let mesh;
      if (i % 4 === 0) mesh = makeCross(mPick);
      else if (i % 4 === 1) mesh = new THREE.Mesh(sphG, mPick);
      else if (i % 4 === 2) mesh = new THREE.Mesh(torG, mPick);
      else mesh = new THREE.Mesh(boxG, mPick);

      const sc = 0.72 + rng() * 0.44;
      mesh.scale.setScalar(sc);
      const rad = 0.68 * sc;
      const a = rng() * Math.PI * 2, el = (rng() - 0.5) * Math.PI * 0.92, r = 0.8 + rng() * 2.8;
      const pos = new THREE.Vector3(Math.cos(a) * Math.cos(el) * r + 2.35, Math.sin(el) * r * 0.88, Math.sin(a) * Math.cos(el) * r);
      mesh.position.copy(pos);
      mesh.rotation.set(rng() * 6, rng() * 6, rng() * 6);
      scene.add(mesh);
      bodies.push({
        mesh, pos, vel: new THREE.Vector3(),
        rotVel: new THREE.Vector3((rng() - 0.5) * 0.5, (rng() - 0.5) * 0.5, (rng() - 0.5) * 0.5),
        rad,
      });
    }

    const ptr = { x: 0.65, y: 0.5, inside: false };
    sectionEl.addEventListener("pointermove", (e) => {
      const r = sectionEl.getBoundingClientRect();
      ptr.x = clamp((e.clientX - r.left) / r.width, 0, 1);
      ptr.y = clamp((e.clientY - r.top) / r.height, 0, 1);
      ptr.inside = true;
    }, { passive: true });
    sectionEl.addEventListener("pointerleave", () => { ptr.inside = false; });

    function resize() {
      const w = sectionEl.clientWidth || window.innerWidth;
      const h = sectionEl.clientHeight || 520;
      renderer.setSize(w, h, false);
      cam.aspect = w / Math.max(1, h);
      cam.updateProjectionMatrix();
    }
    resize();
    window.addEventListener("resize", resize, { passive: true });

    let visible = false;
    const io = new IntersectionObserver((entries) => {
      entries.forEach((en) => { visible = en.isIntersecting; });
    }, { threshold: 0.05 });
    io.observe(sectionEl);

    const curPos = new THREE.Vector3(2.35, 0, 0);
    const prevCur = new THREE.Vector3(2.35, 0, 0);
    const curVel = new THREE.Vector3();
    const diff = new THREE.Vector3();
    const center = new THREE.Vector3(2.35, 0.0, 0.0);
    let lastMs = performance.now();

    function step(nowMs) {
      const dt = Math.min((nowMs - lastMs) / 1000, 0.04);
      lastMs = nowMs;
      if (visible) {
        const halfH = Math.tan(THREE.MathUtils.degToRad(cam.fov * 0.5)) * cam.position.z;
        const halfW = halfH * cam.aspect;
        const tx = ptr.inside ? (ptr.x * 2 - 1) * halfW : Math.cos(nowMs * 0.0009) * 1.9 + 2.35;
        const ty = ptr.inside ? -(ptr.y * 2 - 1) * halfH : Math.sin(nowMs * 0.0011) * 1.2;
        prevCur.copy(curPos);
        curPos.x = lerp(curPos.x, tx, 0.35);
        curPos.y = lerp(curPos.y, ty, 0.35);
        curVel.subVectors(curPos, prevCur).divideScalar(Math.max(dt, 0.008));

        const damp = Math.pow(0.18, dt);
        for (let i = 0; i < bodies.length; i++) {
          const b = bodies[i];
          diff.subVectors(center, b.pos);
          b.vel.addScaledVector(diff, 5.8 * dt);

          diff.subVectors(b.pos, curPos);
          const dC = diff.length();
          const hitR = b.rad + (ptr.inside ? 1.65 : 0.65);
          if (dC < hitR && dC > 0.001) {
            diff.divideScalar(dC);
            b.vel.addScaledVector(diff, (hitR - dC) * 24.0 * dt * 12.0);
            b.vel.addScaledVector(curVel, 0.26);
            b.rotVel.x += (diff.y - diff.z) * 2.4 * dt * 12;
            b.rotVel.y += (diff.z - diff.x) * 2.4 * dt * 12;
          }
        }
        for (let it = 0; it < 2; it++) {
          for (let i = 0; i < bodies.length; i++) {
            for (let j = i + 1; j < bodies.length; j++) {
              const a = bodies[i], b = bodies[j];
              diff.subVectors(b.pos, a.pos);
              const dist = diff.length(), minD = a.rad + b.rad;
              if (dist < minD && dist > 0.0001) {
                diff.divideScalar(dist);
                const ov = (minD - dist) * 0.5;
                a.pos.addScaledVector(diff, -ov);
                b.pos.addScaledVector(diff, ov);
                const rv = b.vel.clone().sub(a.vel).dot(diff);
                if (rv < 0) {
                  const imp = -rv * 0.70;
                  a.vel.addScaledVector(diff, -imp);
                  b.vel.addScaledVector(diff, imp);
                }
              }
            }
          }
        }
        for (const b of bodies) {
          b.vel.multiplyScalar(damp);
          b.pos.addScaledVector(b.vel, dt);
          b.mesh.position.copy(b.pos);
          b.mesh.rotation.x += b.rotVel.x * dt;
          b.mesh.rotation.y += b.rotVel.y * dt;
          b.rotVel.multiplyScalar(Math.pow(0.45, dt));
        }
        renderer.render(scene, cam);
      }
      requestAnimationFrame(step);
    }
    visible = true;
    step(performance.now());
    visible = false;
    requestAnimationFrame(step);
  };
})();
