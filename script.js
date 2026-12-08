/* ═══════════════════════════════════════════════════════════
   AI.FSE.01 — Portfolio Interactions
   ═══════════════════════════════════════════════════════════ */
(() => {
  "use strict";
  gsap.registerPlugin(ScrollTrigger);

  const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ── 1. PRELOADER ─────────────────────────────────────── */
  const preloader = document.getElementById("preloader");
  const bar = document.getElementById("preloaderBar");
  const pct = document.getElementById("preloaderPct");
  let p = 0;
  const tick = setInterval(() => {
    p = Math.min(100, p + Math.random() * 14 + 4);
    bar.style.width = p + "%";
    pct.textContent = Math.floor(p) + "%";
    if (p >= 100) {
      clearInterval(tick);
      setTimeout(() => {
        preloader.classList.add("done");
        setTimeout(() => preloader.remove(), 600);
        heroIntro();
      }, 250);
    }
  }, 90);

  /* ── 2. HERO INTRO ────────────────────────────────────── */
  function heroIntro() {
    gsap.from(".hero__eyebrow", { y: 20, opacity: 0, duration: .7 });
    gsap.from(".hero__title-line", { y: 80, opacity: 0, duration: .9, stagger: .15, ease: "power3.out" });
    gsap.from(".hero__sub", { y: 30, opacity: 0, duration: .8, delay: .4 });
    gsap.from(".hero__cta .btn", { y: 20, opacity: 0, duration: .6, stagger: .12, delay: .55 });
    gsap.from(".hero__hud", { opacity: 0, duration: 1, delay: .8 });
  }

  /* ── 2b. HERO PARALLAX ────────────────────────────────── */
  gsap.to(".hero__content", {
    yPercent: 35, opacity: .15, ease: "none",
    scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: true },
  });
  gsap.to(".hero__runway", {
    yPercent: 18, ease: "none",
    scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: true },
  });

  /* ── 3. SCROLL REVEALS + COUNTERS ─────────────────────── */
  gsap.utils.toArray(".reveal").forEach((el) => {
    gsap.to(el, {
      opacity: 1, y: 0, duration: .8, ease: "power2.out",
      scrollTrigger: { trigger: el, start: "top 88%" },
    });
  });

  gsap.utils.toArray(".stat__num").forEach((el) => {
    const target = +el.dataset.count;
    ScrollTrigger.create({
      trigger: el, start: "top 90%", once: true,
      onEnter: () => gsap.to(el, {
        innerText: target, duration: 1.6, snap: { innerText: 1 }, ease: "power1.out",
      }),
    });
  });

  /* ── 4. NAV ───────────────────────────────────────────── */
  const nav = document.getElementById("nav");
  const burger = document.getElementById("navBurger");
  const navLinks = document.getElementById("navLinks");

  addEventListener("scroll", () => nav.classList.toggle("scrolled", scrollY > 40), { passive: true });
  burger.addEventListener("click", () => {
    burger.classList.toggle("open");
    navLinks.classList.toggle("open");
  });
  navLinks.querySelectorAll("a").forEach((a) =>
    a.addEventListener("click", () => {
      burger.classList.remove("open");
      navLinks.classList.remove("open");
    })
  );

  const sections = document.querySelectorAll("section[id]");
  const navAnchors = document.querySelectorAll(".nav__links a[href^='#']");
  ScrollTrigger.create({
    start: 0, end: "max",
    onUpdate: (self) => {
      let current = "";
      sections.forEach((s) => {
        if (scrollY >= s.offsetTop - 160) current = s.id;
      });
      navAnchors.forEach((a) =>
        a.classList.toggle("active", a.getAttribute("href") === "#" + current)
      );
    },
  });

  /* ── 5. CUSTOM CURSOR ─────────────────────────────────── */
  const cursor = document.getElementById("cursor");
  const dot = document.getElementById("cursorDot");
  let cx = innerWidth / 2, cy = innerHeight / 2, tx = cx, ty = cy;
  addEventListener("mousemove", (e) => { tx = e.clientX; ty = e.clientY; });
  (function loop() {
    cx += (tx - cx) * 0.16; cy += (ty - cy) * 0.16;
    cursor.style.transform = `translate(${cx}px,${cy}px) translate(-50%,-50%)`;
    dot.style.transform = `translate(${tx}px,${ty}px) translate(-50%,-50%)`;
    requestAnimationFrame(loop);
  })();
  document.querySelectorAll("a, button, .chips li, .mission, .badge").forEach((el) => {
    el.addEventListener("mouseenter", () => cursor.classList.add("hovering"));
    el.addEventListener("mouseleave", () => cursor.classList.remove("hovering"));
  });

  /* ── 6. TERMINAL TYPING ───────────────────────────────── */
  const typed = document.getElementById("typed");
  if (typed) {
    const phrase = "whoami → mullangi_rovan | AI Full Stack Engineer";
    let ti = 0;
    function type() {
      if (ti <= phrase.length) {
        typed.textContent = phrase.slice(0, ti++);
        setTimeout(type, 42 + Math.random() * 40);
      }
    }
    ScrollTrigger.create({ trigger: ".terminal", start: "top 85%", once: true, onEnter: type });
  }

  /* ── 7. HUD TELEMETRY ─────────────────────────────────── */
  const hudAlt = document.getElementById("hudAlt");
  const hudSpd = document.getElementById("hudSpd");
  const hudHdg = document.getElementById("hudHdg");
  const hudFuel = document.getElementById("hudFuel");
  let alt = 35000, spd = 480, hdg = 90, fuel = 100;
  setInterval(() => {
    alt = Math.max(28000, Math.min(42000, alt + (Math.random() * 300 - 150)));
    spd = Math.max(420, Math.min(560, spd + (Math.random() * 16 - 8)));
    hdg = (hdg + (Math.random() * 3 - 1.5) + 360) % 360;
    fuel = Math.max(60, Math.min(100, fuel - Math.random() * 0.3));
    hudAlt.textContent = Math.round(alt).toLocaleString();
    hudSpd.textContent = Math.round(spd);
    hudHdg.textContent = String(Math.round(hdg)).padStart(3, "0");
    hudFuel.textContent = Math.round(fuel);
  }, 1200);

  /* ── 8. CONTACT FORM ──────────────────────────────────── */
  const form = document.getElementById("contactForm");
  const status = document.getElementById("contactStatus");
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    status.textContent = "▸ TRANSMISSION SENT — expect a reply on your frequency soon.";
    form.reset();
    gsap.fromTo(status, { opacity: 0 }, { opacity: 1, duration: .4 });
  });

  /* ── 8b. SCROLL PROGRESS + BACK TO TOP ────────────────── */
  const progressBar = document.getElementById("progressBar");
  const toTop = document.getElementById("toTop");
  addEventListener("scroll", () => {
    const h = document.documentElement;
    const pctScroll = h.scrollTop / (h.scrollHeight - h.clientHeight);
    progressBar.style.width = pctScroll * 100 + "%";
    toTop.classList.toggle("show", scrollY > 600);
  }, { passive: true });
  toTop.addEventListener("click", () => scrollTo({ top: 0, behavior: "smooth" }));

  /* ── 8c. MAGNETIC BUTTONS ─────────────────────────────── */
  if (!prefersReduced && matchMedia("(hover: hover)").matches) {
    document.querySelectorAll(".btn").forEach((btn) => {
      btn.addEventListener("mousemove", (e) => {
        const r = btn.getBoundingClientRect();
        const x = (e.clientX - r.left - r.width / 2) / r.width;
        const y = (e.clientY - r.top - r.height / 2) / r.height;
        btn.style.transform = `translate(${x * 8}px, ${y * 6}px)`;
      });
      btn.addEventListener("mouseleave", () => { btn.style.transform = ""; });
    });

    /* ── 8d. 3D TILT CARDS ───────────────────────────────── */
    document.querySelectorAll(".mission, .skill-card, .strength").forEach((card) => {
      card.addEventListener("mousemove", (e) => {
        const r = card.getBoundingClientRect();
        const px = (e.clientX - r.left) / r.width - 0.5;
        const py = (e.clientY - r.top) / r.height - 0.5;
        card.style.transform =
          `perspective(800px) rotateY(${px * 7}deg) rotateX(${-py * 7}deg) translateY(-4px)`;
      });
      card.addEventListener("mouseleave", () => { card.style.transform = ""; });
    });
  }

  /* refresh trigger positions once webfonts finish loading */
  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(() => ScrollTrigger.refresh());
  }

  /* ── 9. THREE.JS STARFIELD + JET ──────────────────────── */
  const canvas = document.getElementById("starfield");
  const hero = document.getElementById("hero");

  function initFallbackStars() {
    const ctx = canvas.getContext("2d");
    let stars = [];
    const resize = () => {
      canvas.width = hero.clientWidth; canvas.height = hero.clientHeight;
      stars = Array.from({ length: 160 }, () => ({
        x: Math.random() * canvas.width, y: Math.random() * canvas.height,
        r: Math.random() * 1.6 + .3, s: Math.random() * .6 + .15,
      }));
    };
    resize();
    addEventListener("resize", resize);
    (function draw() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      stars.forEach((st) => {
        st.y += st.s;
        if (st.y > canvas.height) { st.y = 0; st.x = Math.random() * canvas.width; }
        ctx.globalAlpha = .3 + st.r * .4;
        ctx.fillStyle = "#9fdcff";
        ctx.beginPath(); ctx.arc(st.x, st.y, st.r, 0, 7); ctx.fill();
      });
      requestAnimationFrame(draw);
    })();
  }

  function initThree() {
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(60, hero.clientWidth / hero.clientHeight, .1, 1000);
    const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
    renderer.setSize(hero.clientWidth, hero.clientHeight);
    renderer.setPixelRatio(Math.min(devicePixelRatio, 2));

    // Stars
    const starGeo = new THREE.BufferGeometry();
    const N = 900, pos = new Float32Array(N * 3);
    for (let i = 0; i < N; i++) {
      pos[i * 3] = (Math.random() - .5) * 120;
      pos[i * 3 + 1] = (Math.random() - .5) * 70;
      pos[i * 3 + 2] = -Math.random() * 160 + 20;
    }
    starGeo.setAttribute("position", new THREE.BufferAttribute(pos, 3));
    const stars = new THREE.Points(starGeo, new THREE.PointsMaterial({
      color: 0x9fdcff, size: .22, transparent: true, opacity: .85,
    }));
    scene.add(stars);

    // Jet — stylized wireframe dart
    const jet = new THREE.Group();
    const mat = new THREE.LineBasicMaterial({ color: 0x4fd8ff, transparent: true, opacity: .9 });
    const body = new THREE.Mesh(
      new THREE.ConeGeometry(.55, 4.4, 6),
      new THREE.MeshBasicMaterial({ color: 0x0d1f33, wireframe: true })
    );
    body.rotation.x = Math.PI / 2;
    jet.add(body);
    const wing = new THREE.Mesh(new THREE.BoxGeometry(5.4, .08, 1.1), mat);
    wing.position.z = .9;
    jet.add(wing);
    const tail = new THREE.Mesh(new THREE.BoxGeometry(2.1, .08, .7), mat);
    tail.position.set(0, .55, 1.9);
    jet.add(tail);
    const finL = new THREE.Mesh(new THREE.BoxGeometry(.08, 1, .8), mat);
    finL.position.set(-.5, .4, 1.9); jet.add(finL);
    const finR = finL.clone(); finR.position.x = .5; jet.add(finR);
    scene.add(jet);

    // Contrail particles
    const trail = [];
    const trailGeo = new THREE.BufferGeometry();
    const trailPos = new Float32Array(300 * 3);
    trailGeo.setAttribute("position", new THREE.BufferAttribute(trailPos, 3));
    const trailPts = new THREE.Points(trailGeo, new THREE.PointsMaterial({
      color: 0xffb347, size: .3, transparent: true, opacity: .7,
      blending: THREE.AdditiveBlending, depthWrite: false,
    }));
    scene.add(trailPts);
    let trailIdx = 0;

    camera.position.z = 22;
    let mx = 0, my = 0;
    addEventListener("mousemove", (e) => {
      mx = (e.clientX / innerWidth - .5) * 2;
      my = (e.clientY / innerHeight - .5) * 2;
    });
    addEventListener("resize", () => {
      camera.aspect = hero.clientWidth / hero.clientHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(hero.clientWidth, hero.clientHeight);
    });

    const clock = new THREE.Clock();
    (function animate() {
      requestAnimationFrame(animate);
      const t = clock.getElapsedTime();
      stars.rotation.z = t * .004;

      // Jet flies a lazy figure across the hero, banking on mouse
      const speed = prefersReduced ? 0 : 1;
      const x = Math.sin(t * .18) * 26;
      const y = Math.cos(t * .12) * 7 + Math.sin(t * .9) * .8;
      const z = -4 + Math.sin(t * .25) * 3;
      jet.position.set(x, y, z);
      jet.rotation.z = Math.sin(t * .18 + .6) * -.35 - mx * .15;
      jet.rotation.y = mx * .4;
      jet.rotation.x = my * .25 + Math.PI; // nose forward
      jet.visible = x > -30 && x < 30; // fly off-screen periodically

      // Emit contrail while visible
      if (jet.visible && !prefersReduced && Math.random() < .5) {
        const wp = new THREE.Vector3();
        jet.getWorldPosition(wp);
        wp.z += 2.2; wp.y -= .3;
        trailPos[trailIdx * 3] = wp.x; trailPos[trailIdx * 3 + 1] = wp.y; trailPos[trailIdx * 3 + 2] = wp.z;
        trailIdx = (trailIdx + 1) % 300;
        trailGeo.attributes.position.needsUpdate = true;
      }

      camera.position.x += (mx * 2.4 - camera.position.x) * .04;
      camera.position.y += (-my * 1.4 - camera.position.y) * .04;
      camera.lookAt(0, 0, 0);
      renderer.render(scene, camera);
    })();
  }

  try {
    if (window.THREE) initThree(); else initFallbackStars();
  } catch (err) {
    initFallbackStars();
  }
})();
