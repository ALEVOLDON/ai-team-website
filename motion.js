/* ==========================================================================
   AI-Team Studio — Precision IDE Motion & Interactive 3D DAG Canvas
   GSAP 3 + ScrollTrigger choreography + 60fps 3D wireframe DAG + subtle 3D tilt.
   Respects prefers-reduced-motion and degrades gracefully if CDN is offline.
   ========================================================================== */

(function () {
  "use strict";

  const prefersReduced =
    window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const isTouchDevice =
    "ontouchstart" in window || navigator.maxTouchPoints > 0;

  /* ------------------------------------------------------------------------
     1. Interactive 3D Architectural Wireframe DAG Canvas (Zero external deps)
     ------------------------------------------------------------------------ */
  function initHero3DCanvas() {
    const canvas = document.getElementById("hero-3d-canvas");
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let width = 0;
    let height = 0;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    // Architectural 3D graph: 22 precision nodes in a layered orbital lattice
    const nodes = [];
    const edges = [];

    // 5 core "agent" anchor vertices (pentagonal prism) + 17 orbital DAG nodes
    for (let i = 0; i < 5; i++) {
      const a = (i / 5) * Math.PI * 2;
      nodes.push({
        x: Math.cos(a) * 1.15,
        y: Math.sin(a) * 0.72,
        z: (i % 2 === 0 ? 0.55 : -0.55),
        core: true,
        accent: i === 0, // single disciplined emerald node
      });
    }
    for (let i = 0; i < 17; i++) {
      const phi = Math.acos(1 - (2 * (i + 0.5)) / 17);
      const theta = Math.PI * (1 + Math.sqrt(5)) * i;
      const r = 1.65 + (i % 3) * 0.22;
      nodes.push({
        x: r * Math.sin(phi) * Math.cos(theta),
        y: r * Math.sin(phi) * Math.sin(theta) * 0.72,
        z: r * Math.cos(phi),
        core: false,
        accent: false,
      });
    }

    // Connect nearby vertices into a clean architectural DAG wireframe
    for (let i = 0; i < nodes.length; i++) {
      for (let j = i + 1; j < nodes.length; j++) {
        const dx = nodes[i].x - nodes[j].x;
        const dy = nodes[i].y - nodes[j].y;
        const dz = nodes[i].z - nodes[j].z;
        const dist = Math.hypot(dx, dy, dz);
        if (dist < 1.52) {
          edges.push([i, j, dist]);
        }
      }
    }

    function resize() {
      const rect = canvas.parentElement.getBoundingClientRect();
      width = Math.max(320, Math.floor(rect.width));
      height = Math.max(420, Math.floor(rect.height));
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
    resize();
    window.addEventListener("resize", resize, { passive: true });

    let rotY = 0.35;
    let rotX = 0.18;
    let targetMouseX = 0;
    let targetMouseY = 0;
    let smoothMouseX = 0;
    let smoothMouseY = 0;

    if (!isTouchDevice && !prefersReduced) {
      window.addEventListener(
        "mousemove",
        (e) => {
          targetMouseX = (e.clientX / window.innerWidth - 0.5) * 0.55;
          targetMouseY = (e.clientY / window.innerHeight - 0.5) * 0.35;
        },
        { passive: true }
      );
    }

    function project(p, sinY, cosY, sinX, cosX) {
      // Rotate around Y
      const x1 = p.x * cosY - p.z * sinY;
      const z1 = p.x * sinY + p.z * cosY;
      // Rotate around X
      const y2 = p.y * cosX - z1 * sinX;
      const z2 = p.y * sinX + z1 * cosX;

      const fov = 4.6;
      const scale = fov / (fov + z2 + 2.4);
      const radius = Math.min(width, height) * 0.42;
      return {
        sx: width * 0.5 + x1 * radius * scale,
        sy: height * 0.44 + y2 * radius * scale,
        z: z2,
        scale,
        core: p.core,
        accent: p.accent,
      };
    }

    let rafId = null;
    let pulsePhase = 0;

    function renderFrame() {
      ctx.clearRect(0, 0, width, height);

      if (!prefersReduced) {
        rotY += 0.0018;
        pulsePhase += 0.02;
      }
      smoothMouseX += (targetMouseX - smoothMouseX) * 0.05;
      smoothMouseY += (targetMouseY - smoothMouseY) * 0.05;

      const ay = rotY + smoothMouseX;
      const ax = rotX + smoothMouseY;
      const sinY = Math.sin(ay), cosY = Math.cos(ay);
      const sinX = Math.sin(ax), cosX = Math.cos(ax);

      const projected = nodes.map((n) => project(n, sinY, cosY, sinX, cosX));

      // Draw crisp architectural edges
      ctx.lineWidth = 1;
      for (let k = 0; k < edges.length; k++) {
        const [i, j] = edges[k];
        const a = projected[i];
        const b = projected[j];
        const depthAlpha = Math.max(0.03, Math.min(0.18, ((a.scale + b.scale) * 0.5 - 0.55) * 0.32));
        ctx.strokeStyle =
          a.accent || b.accent
            ? `rgba(16, 185, 129, ${(depthAlpha * 1.45).toFixed(3)})`
            : `rgba(244, 244, 245, ${depthAlpha.toFixed(3)})`;
        ctx.beginPath();
        ctx.moveTo(a.sx, a.sy);
        ctx.lineTo(b.sx, b.sy);
        ctx.stroke();
      }

      // Draw vertices (sorted back-to-front)
      for (let i = 0; i < projected.length; i++) {
        const pt = projected[i];
        const alpha = Math.max(0.12, Math.min(0.85, (pt.scale - 0.5) * 1.1));
        const r = pt.core ? 3.2 * pt.scale : 1.9 * pt.scale;
        ctx.beginPath();
        ctx.arc(pt.sx, pt.sy, Math.max(1.2, r), 0, Math.PI * 2);
        if (pt.accent) {
          ctx.fillStyle = `rgba(16, 185, 129, ${Math.min(0.95, alpha + 0.15).toFixed(3)})`;
          ctx.fill();
          // Subtle crisp outer ring (not a blurry glow orb)
          ctx.beginPath();
          ctx.arc(pt.sx, pt.sy, Math.max(4, r + 3.5 + Math.sin(pulsePhase) * 1.2), 0, Math.PI * 2);
          ctx.strokeStyle = "rgba(16, 185, 129, 0.28)";
          ctx.lineWidth = 1;
          ctx.stroke();
        } else {
          ctx.fillStyle = pt.core
            ? `rgba(250, 250, 250, ${alpha.toFixed(3)})`
            : `rgba(161, 161, 170, ${(alpha * 0.7).toFixed(3)})`;
          ctx.fill();
        }
      }

      if (!prefersReduced) {
        rafId = window.requestAnimationFrame(renderFrame);
      }
    }

    renderFrame();

    // Pause animation when tab is hidden to save CPU/battery
    document.addEventListener("visibilitychange", () => {
      if (prefersReduced) return;
      if (document.hidden && rafId) {
        cancelAnimationFrame(rafId);
        rafId = null;
      } else if (!document.hidden && !rafId) {
        rafId = requestAnimationFrame(renderFrame);
      }
    });
  }

  /* ------------------------------------------------------------------------
     2. Subtle 3D Mouse Tilt on Precision Cards (Desktop only)
     ------------------------------------------------------------------------ */
  function init3DCardTilt() {
    if (prefersReduced || isTouchDevice) return;
    const selectors = ".arch-card, .price-card, .metric-card";
    document.querySelectorAll(selectors).forEach((card) => {
      card.addEventListener("mousemove", (e) => {
        const rect = card.getBoundingClientRect();
        const x = (e.clientX - rect.left) / rect.width - 0.5;
        const y = (e.clientY - rect.top) / rect.height - 0.5;
        const rotX = (-y * 6).toFixed(2);
        const rotY = (x * 6).toFixed(2);
        card.style.transform = `perspective(900px) rotateX(${rotX}deg) rotateY(${rotY}deg) translateY(-2px)`;
      });
      card.addEventListener("mouseleave", () => {
        card.style.transform = "";
      });
    });
  }

  /* ------------------------------------------------------------------------
     3. GSAP 3 + ScrollTrigger Choreography
     ------------------------------------------------------------------------ */
  function initGSAPAnimations() {
    if (prefersReduced || typeof window.gsap === "undefined") return;
    const gsap = window.gsap;
    if (window.ScrollTrigger) {
      gsap.registerPlugin(window.ScrollTrigger);
    }

    // 3a. Hero entrance choreography
    const tl = gsap.timeline({ defaults: { ease: "power3.out", duration: 0.72 } });
    tl.from(".hero-eyebrow", { y: 16, opacity: 0, duration: 0.5 })
      .from(".hero h1", { y: 24, opacity: 0 }, "-=0.32")
      .from(".hero-subtitle", { y: 18, opacity: 0 }, "-=0.45")
      .from(".hero-cta-group .btn", { y: 14, opacity: 0, stagger: 0.08, clearProps: "transform" }, "-=0.45")
      .from(".metrics-strip .metric-card", { y: 16, opacity: 0, stagger: 0.06, clearProps: "transform" }, "-=0.4")
      .from(
        ".real-studio-preview",
        { y: 28, opacity: 0, scale: 0.985, duration: 0.85, clearProps: "transform" },
        "-=0.35"
      );

    // 3b. Animate numeric counters on metrics strip
    const animateCounter = (elId, suffix) => {
      const el = document.getElementById(elId);
      if (!el) return;
      const target = parseInt((el.textContent || "").replace(/[^\d]/g, ""), 10);
      if (!target || isNaN(target)) return;
      const counter = { val: 0 };
      gsap.to(counter, {
        val: target,
        duration: 1.2,
        delay: 0.35,
        ease: "power2.out",
        onUpdate: () => {
          el.textContent = Math.round(counter.val) + (suffix || "");
        },
      });
    };
    animateCounter("metric-releases", "");
    animateCounter("metric-tests", "+");

    if (!window.ScrollTrigger) return;

    // 3c. ScrollTrigger reveals for sections
    const revealGroup = (triggerSel, itemSel, stagger = 0.08) => {
      const items = document.querySelectorAll(itemSel);
      if (!items.length) return;
      gsap.from(items, {
        y: 26,
        opacity: 0,
        duration: 0.65,
        stagger,
        ease: "power3.out",
        clearProps: "transform",
        scrollTrigger: {
          trigger: triggerSel,
          start: "top 86%",
          once: true,
        },
      });
    };

    revealGroup("#architecture", "#architecture .arch-card", 0.09);
    revealGroup("#devlog", "#devlog .featured-release-box, #devlog .devlog-card", 0.08);
    revealGroup("#showcase", "#showcase .project-card", 0.06);
    revealGroup("#pricing", "#pricing .price-card", 0.1);
  }

  window.addEventListener("DOMContentLoaded", () => {
    initHero3DCanvas();
    init3DCardTilt();
    // Wait a tick so app.js finishes rendering dynamic devlog/showcase cards before ScrollTrigger measures
    setTimeout(initGSAPAnimations, 60);
  });
})();
