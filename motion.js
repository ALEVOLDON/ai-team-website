/* ==========================================================================
   AI-Team Studio — Precision IDE 3D DAG Graphics & GSAP 3 Motion
   - Crisp 60fps 3D wireframe DAG with live traveling data pulses & mouse parallax
   - GSAP 3 + ScrollTrigger entrance choreography + 3D perspective scroll-scrub
   - Subtle monochrome cursor-tracking card spotlight + 3D tilt (desktop)
   ========================================================================== */

(function () {
  "use strict";

  // Use pointer:fine check instead of maxTouchPoints (Windows laptops often report maxTouchPoints > 0 even with a mouse)
  const hasFinePointer =
    !window.matchMedia || window.matchMedia("(pointer: fine)").matches || window.innerWidth >= 768;

  /* ------------------------------------------------------------------------
     1. Expressive 3D Wireframe DAG Constellation + Live Data Pulses
     ------------------------------------------------------------------------ */
  function initHero3DCanvas() {
    const canvas = document.getElementById("hero-3d-canvas");
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let width = 0;
    let height = 0;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    const nodes = [];
    const edges = [];

    // 5 core agent anchor vertices + 21 wide orbital DAG vertices (frames both flanks of Hero)
    for (let i = 0; i < 5; i++) {
      const a = (i / 5) * Math.PI * 2;
      nodes.push({
        x: Math.cos(a) * 1.45,
        y: Math.sin(a) * 0.78,
        z: i % 2 === 0 ? 0.65 : -0.65,
        core: true,
        accent: i === 0 || i === 2,
      });
    }
    for (let i = 0; i < 21; i++) {
      const phi = Math.acos(1 - (2 * (i + 0.5)) / 21);
      const theta = Math.PI * (1 + Math.sqrt(5)) * i;
      const r = 1.95 + (i % 3) * 0.28;
      nodes.push({
        x: r * Math.sin(phi) * Math.cos(theta) * 1.35,
        y: r * Math.sin(phi) * Math.sin(theta) * 0.72,
        z: r * Math.cos(phi),
        core: false,
        accent: false,
      });
    }

    for (let i = 0; i < nodes.length; i++) {
      for (let j = i + 1; j < nodes.length; j++) {
        const dist = Math.hypot(
          nodes[i].x - nodes[j].x,
          nodes[i].y - nodes[j].y,
          nodes[i].z - nodes[j].z
        );
        if (dist < 1.85) {
          edges.push([i, j]);
        }
      }
    }

    // 10 live data packets traveling along 3D DAG edges
    const pulses = Array.from({ length: 10 }, (_, idx) => ({
      edgeIdx: (idx * 7) % Math.max(1, edges.length),
      t: (idx / 10) % 1,
      speed: 0.006 + (idx % 4) * 0.0025,
      emerald: idx % 2 === 0,
    }));

    function resize() {
      const rect = canvas.parentElement.getBoundingClientRect();
      width = Math.max(320, Math.floor(rect.width));
      height = width < 640 ? 440 : 620;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
    resize();
    window.addEventListener("resize", resize, { passive: true });

    let rotY = 0.4;
    let rotX = 0.22;
    let targetMouseX = 0;
    let targetMouseY = 0;
    let smoothMouseX = 0;
    let smoothMouseY = 0;

    if (hasFinePointer) {
      window.addEventListener(
        "pointermove",
        (e) => {
          targetMouseX = (e.clientX / window.innerWidth - 0.5) * 1.4;
          targetMouseY = (e.clientY / window.innerHeight - 0.5) * 0.85;
        },
        { passive: true }
      );
    }

    function project(p, sinY, cosY, sinX, cosX) {
      const x1 = p.x * cosY - p.z * sinY;
      const z1 = p.x * sinY + p.z * cosY;
      const y2 = p.y * cosX - z1 * sinX;
      const z2 = p.y * sinX + z1 * cosX;

      const fov = 4.5;
      const scale = fov / (fov + z2 + 2.5);
      // Isotropic 3D radius prevents horizontal squishing on narrow mobile viewports
      const isMobile = width < 640;
      const baseRadius = isMobile ? Math.min(width * 0.42, height * 0.4) : Math.min(width * 0.27, height * 0.46);
      const radiusX = isMobile ? baseRadius * 0.92 : baseRadius * 1.18;
      const radiusY = baseRadius;
      return {
        sx: width * 0.5 + x1 * radiusX * scale,
        sy: height * 0.44 + y2 * radiusY * scale,
        z: z2,
        scale,
        core: p.core,
        accent: p.accent,
      };
    }

    let rafId = null;
    let phase = 0;

    function renderFrame() {
      ctx.clearRect(0, 0, width, height);

      rotY += 0.0045;
      phase += 0.038;
      smoothMouseX += (targetMouseX - smoothMouseX) * 0.08;
      smoothMouseY += (targetMouseY - smoothMouseY) * 0.08;

      const ay = rotY + smoothMouseX;
      const ax = rotX + smoothMouseY;
      const sinY = Math.sin(ay), cosY = Math.cos(ay);
      const sinX = Math.sin(ax), cosX = Math.cos(ax);

      const projected = nodes.map((n) => project(n, sinY, cosY, sinX, cosX));

      // Draw crisp visible wireframe edges
      ctx.lineWidth = 1.15;
      for (let k = 0; k < edges.length; k++) {
        const [i, j] = edges[k];
        const a = projected[i];
        const b = projected[j];
        const avgScale = (a.scale + b.scale) * 0.5;
        const alpha = Math.max(0.08, Math.min(0.42, (avgScale - 0.42) * 0.65));
        ctx.strokeStyle =
          a.accent || b.accent
            ? `rgba(16, 185, 129, ${(alpha * 1.15).toFixed(3)})`
            : `rgba(244, 244, 245, ${alpha.toFixed(3)})`;
        ctx.beginPath();
        ctx.moveTo(a.sx, a.sy);
        ctx.lineTo(b.sx, b.sy);
        ctx.stroke();
      }

      // Draw traveling data packets along 3D DAG edges
      if (edges.length > 0) {
        for (let pIdx = 0; pIdx < pulses.length; pIdx++) {
          const pulse = pulses[pIdx];
          pulse.t += pulse.speed;
          if (pulse.t >= 1) {
            pulse.t = 0;
            pulse.edgeIdx = (pulse.edgeIdx + 5) % edges.length;
          }
          const [i, j] = edges[pulse.edgeIdx];
          const a = projected[i];
          const b = projected[j];
          const px = a.sx + (b.sx - a.sx) * pulse.t;
          const py = a.sy + (b.sy - a.sy) * pulse.t;
          const pr = 2.6 * ((a.scale + b.scale) * 0.5);
          ctx.beginPath();
          ctx.arc(px, py, Math.max(1.8, pr), 0, Math.PI * 2);
          ctx.fillStyle = pulse.emerald ? "#10b981" : "#fafafa";
          ctx.fill();
        }
      }

      // Draw vertices
      for (let i = 0; i < projected.length; i++) {
        const pt = projected[i];
        const alpha = Math.max(0.28, Math.min(0.95, (pt.scale - 0.4) * 1.35));
        const r = pt.core ? 4.2 * pt.scale : 2.4 * pt.scale;
        ctx.beginPath();
        ctx.arc(pt.sx, pt.sy, Math.max(1.6, r), 0, Math.PI * 2);
        if (pt.accent) {
          ctx.fillStyle = `rgba(16, 185, 129, ${alpha.toFixed(3)})`;
          ctx.fill();
          ctx.beginPath();
          ctx.arc(pt.sx, pt.sy, Math.max(5.5, r + 4.5 + Math.sin(phase) * 1.8), 0, Math.PI * 2);
          ctx.strokeStyle = "rgba(16, 185, 129, 0.48)";
          ctx.lineWidth = 1.2;
          ctx.stroke();
        } else {
          ctx.fillStyle = pt.core
            ? `rgba(250, 250, 250, ${alpha.toFixed(3)})`
            : `rgba(212, 212, 216, ${(alpha * 0.85).toFixed(3)})`;
          ctx.fill();
        }
      }

      rafId = window.requestAnimationFrame(renderFrame);
    }

    renderFrame();

    document.addEventListener("visibilitychange", () => {
      if (document.hidden && rafId) {
        cancelAnimationFrame(rafId);
        rafId = null;
      } else if (!document.hidden && !rafId) {
        rafId = requestAnimationFrame(renderFrame);
      }
    });
  }

  /* ------------------------------------------------------------------------
     2. Interactive 3D Mouse Tilt + Monochrome Cursor Spotlight
     ------------------------------------------------------------------------ */
  function initInteractiveCards() {
    if (!hasFinePointer) return;
    const selectors = ".arch-card, .price-card, .metric-card, .project-card";
    document.querySelectorAll(selectors).forEach((card) => {
      card.addEventListener("pointermove", (e) => {
        const rect = card.getBoundingClientRect();
        const relX = e.clientX - rect.left;
        const relY = e.clientY - rect.top;
        card.style.setProperty("--mx", `${relX}px`);
        card.style.setProperty("--my", `${relY}px`);

        const nx = relX / rect.width - 0.5;
        const ny = relY / rect.height - 0.5;
        const rotX = (-ny * 8).toFixed(2);
        const rotY = (nx * 8).toFixed(2);
        card.style.transform = `perspective(900px) rotateX(${rotX}deg) rotateY(${rotY}deg) translateY(-3px)`;
      });
      card.addEventListener("mouseleave", () => {
        card.style.transform = "";
      });
    });
  }

  /* ------------------------------------------------------------------------
     3. GSAP 3 + ScrollTrigger Choreography & 3D Perspective Scroll-Scrub
     ------------------------------------------------------------------------ */
  function initGSAPAnimations() {
    if (typeof window.gsap === "undefined") return;
    const gsap = window.gsap;
    if (window.ScrollTrigger) {
      gsap.registerPlugin(window.ScrollTrigger);
    }

    // 3a. Crisp Hero entrance timeline
    const tl = gsap.timeline({ defaults: { ease: "power3.out", duration: 0.85 } });
    tl.from(".hero-eyebrow", { y: 20, opacity: 0, duration: 0.55 })
      .from(".hero h1", { y: 32, opacity: 0 }, "-=0.35")
      .from(".hero-subtitle", { y: 22, opacity: 0 }, "-=0.5")
      .from(".hero-cta-group .btn", { y: 18, opacity: 0, stagger: 0.09, clearProps: "transform" }, "-=0.5")
      .from(".metrics-strip .metric-card", { y: 22, opacity: 0, stagger: 0.07, clearProps: "transform" }, "-=0.45");

    // 3b. Animated numeric counters
    const animateCounter = (elId, suffix) => {
      const el = document.getElementById(elId);
      if (!el) return;
      const target = parseInt((el.textContent || "").replace(/[^\d]/g, ""), 10);
      if (!target || isNaN(target)) return;
      const counter = { val: 0 };
      gsap.to(counter, {
        val: target,
        duration: 1.4,
        delay: 0.3,
        ease: "power2.out",
        onUpdate: () => {
          el.textContent = Math.round(counter.val) + (suffix || "");
        },
      });
    };
    animateCounter("metric-releases", "");
    animateCounter("metric-tests", "+");

    if (!window.ScrollTrigger) return;

    // 3c. 3D perspective lift on the 1080p Video Presentation window tied to scroll (scrub)
    const videoFrame = document.querySelector(".real-studio-preview");
    if (videoFrame) {
      gsap.fromTo(
        videoFrame,
        { rotateX: 9, y: 28, scale: 0.96, transformPerspective: 1200 },
        {
          rotateX: 0,
          y: 0,
          scale: 1,
          ease: "none",
          scrollTrigger: {
            trigger: videoFrame,
            start: "top 95%",
            end: "top 35%",
            scrub: 0.6,
          },
        }
      );
    }

    // 3d. Subtle parallax depth on the 3D DAG canvas as you scroll down
    const canvas = document.getElementById("hero-3d-canvas");
    if (canvas) {
      gsap.to(canvas, {
        y: 120,
        opacity: 0.25,
        ease: "none",
        scrollTrigger: {
          trigger: ".hero",
          start: "top top",
          end: "bottom top",
          scrub: 0.5,
        },
      });
    }

    // 3e. Replayable ScrollTrigger reveals for all card sections
    const revealGroup = (triggerSel, itemSel, stagger = 0.09) => {
      const items = document.querySelectorAll(itemSel);
      if (!items.length) return;
      gsap.from(items, {
        y: 34,
        opacity: 0,
        duration: 0.7,
        stagger,
        ease: "power3.out",
        clearProps: "transform",
        scrollTrigger: {
          trigger: triggerSel,
          start: "top 86%",
          toggleActions: "play none none reverse",
        },
      });
    };

    revealGroup("#architecture", "#architecture .arch-card", 0.1);
    revealGroup("#devlog", "#devlog .featured-release-box, #devlog .devlog-card", 0.09);
    revealGroup("#showcase", "#showcase .project-card", 0.07);
    revealGroup("#pricing", "#pricing .price-card", 0.11);

    // Recalculate trigger offsets after dynamic DOM & media layout settles
    setTimeout(() => window.ScrollTrigger && window.ScrollTrigger.refresh(), 300);
    window.addEventListener("load", () => window.ScrollTrigger && window.ScrollTrigger.refresh());
  }

  window.addEventListener("DOMContentLoaded", () => {
    initHero3DCanvas();
    setTimeout(() => {
      initInteractiveCards();
      initGSAPAnimations();
    }, 80);
  });
})();
