/* TVControl website: header, reveals, feature tour, FAQ and the remote demo. */
(() => {
  "use strict";

  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const finePointer = window.matchMedia("(pointer: fine)").matches;

  /* ---------- Header ---------- */
  const header = document.querySelector(".site-header");
  const onScroll = () => header.classList.toggle("is-scrolled", window.scrollY > 8);
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  /* ---------- Reveal on scroll ---------- */
  const reveals = document.querySelectorAll(".reveal");
  // Siblings that appear together come in one after another.
  reveals.forEach((el) => {
    const siblings = [...el.parentElement.children].filter((c) => c.classList.contains("reveal"));
    const i = siblings.indexOf(el);
    if (siblings.length > 1 && i > 0) el.style.setProperty("--rd", `${Math.min(i, 5) * 80}ms`);
  });
  const revealer = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting) {
        e.target.classList.add("is-in");
        revealer.unobserve(e.target);
      }
    });
  }, { rootMargin: "0px 0px -8% 0px", threshold: 0.12 });
  reveals.forEach((el) => revealer.observe(el));

  /* ---------- Hero parallax ---------- */
  const phones = document.querySelector(".hero-phones");
  if (phones && finePointer && !reduceMotion) {
    let raf = 0;
    window.addEventListener("pointermove", (e) => {
      if (window.scrollY > window.innerHeight) return;
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const x = (e.clientX / window.innerWidth - 0.5) * 18;
        const y = (e.clientY / window.innerHeight - 0.5) * 14;
        phones.style.setProperty("--px", `${x.toFixed(1)}px`);
        phones.style.setProperty("--py", `${y.toFixed(1)}px`);
      });
    }, { passive: true });
  }

  /* ---------- Feature tour ---------- */
  const steps = document.querySelectorAll(".step");
  const shots = document.querySelectorAll(".tour-phone img");
  const showStep = (n) => {
    steps.forEach((s) => s.classList.toggle("is-on", s.dataset.step === n));
    shots.forEach((s) => s.classList.toggle("is-on", s.dataset.step === n));
  };
  const stepper = new IntersectionObserver((entries) => {
    entries.forEach((e) => { if (e.isIntersecting) showStep(e.target.dataset.step); });
  }, { rootMargin: "-45% 0px -45% 0px" });
  steps.forEach((s) => stepper.observe(s));
  showStep("0");

  /* ---------- Feature cards on phones: dots follow the swipe ---------- */
  const track = document.querySelector(".tour-steps");
  const dots = document.querySelector(".tour-dots");
  if (track && dots) {
    steps.forEach(() => dots.appendChild(document.createElement("span")));
    const marks = [...dots.children];
    let rafDots = 0;
    const syncDots = () => {
      const first = steps[0];
      const stride = steps.length > 1 ? steps[1].offsetLeft - first.offsetLeft : 1;
      const i = Math.max(0, Math.min(steps.length - 1, Math.round(track.scrollLeft / stride)));
      marks.forEach((m, k) => m.classList.toggle("is-on", k === i));
    };
    track.addEventListener("scroll", () => {
      cancelAnimationFrame(rafDots);
      rafDots = requestAnimationFrame(syncDots);
    }, { passive: true });
    syncDots();
  }

  /* ---------- Floating download bar on phones ---------- */
  const sticky = document.getElementById("sticky-cta");
  const heroCta = document.querySelector(".hero .cta-row");
  const finalSection = document.querySelector(".final");
  if (sticky && heroCta && finalSection) {
    let pastHero = false;
    let atEnd = false;
    const update = () => sticky.classList.toggle("is-on", pastHero && !atEnd);
    new IntersectionObserver(([e]) => {
      pastHero = !e.isIntersecting && e.boundingClientRect.top < 0;
      update();
    }).observe(heroCta);
    new IntersectionObserver(([e]) => {
      atEnd = e.isIntersecting || e.boundingClientRect.top < 0;
      update();
    }).observe(finalSection);
  }

  /* ---------- FAQ: smooth open and close ---------- */
  document.querySelectorAll(".faq details").forEach((d) => {
    const summary = d.querySelector("summary");
    const answer = d.querySelector(".answer");
    summary.addEventListener("click", (e) => {
      e.preventDefault();
      if (d.open) {
        d.classList.remove("is-open");
        const done = () => { d.open = false; };
        if (reduceMotion) done(); else answer.addEventListener("transitionend", done, { once: true });
      } else {
        d.open = true;
        requestAnimationFrame(() => requestAnimationFrame(() => d.classList.add("is-open")));
      }
    });
  });

  /* ---------- Remote demo ---------- */
  const demo = document.getElementById("demo");
  if (!demo) return;

  const grid = document.getElementById("tv-grid");
  const focusRing = document.getElementById("tv-focus");
  const player = document.getElementById("tv-player");
  const playerTitle = document.getElementById("tv-player-title");
  const volume = document.getElementById("tv-volume");
  const volumeFill = document.getElementById("tv-volume-fill");
  const volumeNum = document.getElementById("tv-volume-num");
  const clock = document.getElementById("tv-clock");
  const channelOsd = document.getElementById("tv-channel");
  const channelNum = document.getElementById("tv-channel-num");
  const channelName = document.getElementById("tv-channel-name");
  const channels = ["News", "Sports", "Movies", "Nature", "Music", "Kids", "Cooking", "Travel", "Comedy", "Science"];
  let channel = 3;
  let channelTimer = 0;
  const showChannel = () => {
    channelNum.textContent = String(channel + 1);
    channelName.textContent = channels[channel];
    channelOsd.classList.add("is-on");
    clearTimeout(channelTimer);
    channelTimer = setTimeout(() => channelOsd.classList.remove("is-on"), 1600);
  };

  const shows = [
    ["Night Drive", "#3a2f6b", "#c75b7a"],
    ["Low Tide", "#1d4e66", "#4fb3a9"],
    ["Paper Moons", "#5b3a1e", "#e0a35a"],
    ["The Quiet Hour", "#222a4d", "#7b86d8"],
    ["Red Line", "#4a1420", "#e2534f"],
    ["Wild Gardens", "#1e3d26", "#8cc265"],
    ["Static", "#2b2b38", "#9a9ab3"],
    ["Northern Lights", "#11324a", "#5fd0c5"],
  ];
  const cols = 4;
  shows.forEach(([title, a, b]) => {
    const t = document.createElement("div");
    t.className = "tile";
    t.dataset.title = title;
    t.style.setProperty("--tile", `radial-gradient(120% 90% at 85% 10%, ${b}, transparent 60%), linear-gradient(160deg, ${a}, #0b0b12)`);
    grid.appendChild(t);
  });
  const tiles = [...grid.children];

  let focus = 0;
  let playing = false;
  let level = 12;

  const tick = () => {
    const d = new Date();
    clock.textContent = `${String(d.getHours()).padStart(2, "0")}:${String(d.getMinutes()).padStart(2, "0")}`;
  };
  tick();
  setInterval(tick, 30000);

  const placeFocus = () => {
    tiles.forEach((t, i) => t.classList.toggle("is-focus", i === focus));
    const tile = tiles[focus];
    // Tiles and the ring share the screen as their frame, so offsets line up.
    const scale = 1.07;
    const w = tile.offsetWidth * scale;
    const h = tile.offsetHeight * scale;
    const x = tile.offsetLeft - (w - tile.offsetWidth) / 2;
    const y = tile.offsetTop - (h - tile.offsetHeight) / 2;
    focusRing.style.width = `${w}px`;
    focusRing.style.height = `${h}px`;
    focusRing.style.transform = `translate(${x}px, ${y}px)`;
  };
  // Waits for layout so the ring lands on the first tile.
  requestAnimationFrame(placeFocus);
  window.addEventListener("resize", placeFocus);
  if (document.fonts) document.fonts.ready.then(placeFocus);

  const buzz = (ms) => {
    if (navigator.vibrate) { try { navigator.vibrate(ms); } catch (_) { /* not allowed yet */ } }
  };
  const bump = () => {
    focusRing.classList.remove("is-bump");
    void focusRing.offsetWidth;
    focusRing.classList.add("is-bump");
  };

  let volumeTimer = 0;
  const showVolume = () => {
    volumeFill.style.height = `${(level / 30) * 100}%`;
    volumeNum.textContent = String(level);
    volume.classList.add("is-on");
    clearTimeout(volumeTimer);
    volumeTimer = setTimeout(() => volume.classList.remove("is-on"), 1400);
  };

  const press = (key) => {
    switch (key) {
      case "up": case "down": case "left": case "right": {
        if (playing) return false;
        const row = Math.floor(focus / cols);
        const col = focus % cols;
        const rows = Math.ceil(tiles.length / cols);
        let next = focus;
        if (key === "left" && col > 0) next--;
        if (key === "right" && col < cols - 1) next++;
        if (key === "up" && row > 0) next -= cols;
        if (key === "down" && row < rows - 1) next += cols;
        if (next === focus) { bump(); return false; }
        focus = next;
        placeFocus();
        return true;
      }
      case "ok": {
        if (playing) return true;
        playing = true;
        playerTitle.textContent = tiles[focus].dataset.title;
        player.style.setProperty("--tile", tiles[focus].style.getPropertyValue("--tile"));
        player.classList.add("is-on");
        return true;
      }
      case "back": case "home": {
        if (playing) {
          playing = false;
          player.classList.remove("is-on");
        }
        if (key === "home") { focus = 0; placeFocus(); }
        return true;
      }
      case "chup": channel = (channel + 1) % channels.length; showChannel(); return true;
      case "chdown": channel = (channel + channels.length - 1) % channels.length; showChannel(); return true;
      case "volup": level = Math.min(30, level + 1); showVolume(); return true;
      case "voldown": level = Math.max(0, level - 1); showVolume(); return true;
    }
    return false;
  };

  // Holding repeats like the app: a short wait, then faster and faster.
  // Arrows speed up the longer you hold; volume and channels keep an even pace.
  const NAVIGATION = { first: 400, start: 150, fastest: 70, ramp: 2000 };
  const STEADY = { first: 420, start: 145, fastest: 145, ramp: 0 };
  const paces = { up: NAVIGATION, down: NAVIGATION, left: NAVIGATION, right: NAVIGATION, volup: STEADY, voldown: STEADY, chup: STEADY, chdown: STEADY };
  const intervalAt = (pace, elapsed) => {
    if (!pace.ramp) return pace.start;
    const t = Math.min(1, Math.max(0, elapsed / pace.ramp));
    const eased = t * t * (3 - 2 * t);
    return pace.start + (pace.fastest - pace.start) * eased;
  };
  let holdTimer = 0;
  const stopHold = () => { clearTimeout(holdTimer); holdTimer = 0; };
  const startHold = (key) => {
    stopHold();
    const pace = paces[key];
    if (!pace) return;
    let began = 0;
    const loop = () => {
      if (!began) began = performance.now();
      press(key);
      buzz(4);
      holdTimer = setTimeout(loop, intervalAt(pace, performance.now() - began));
    };
    holdTimer = setTimeout(loop, pace.first);
  };

  const keyButtons = demo.querySelectorAll(".key");
  keyButtons.forEach((btn) => {
    const key = btn.dataset.key;
    btn.addEventListener("pointerdown", (e) => {
      if (e.button !== 0) return;
      e.preventDefault();
      btn.setPointerCapture(e.pointerId);
      btn.classList.add("is-down");
      press(key);
      buzz(key === "ok" ? 12 : 8);
      startHold(key);
    });
    const release = () => { btn.classList.remove("is-down"); stopHold(); };
    btn.addEventListener("pointerup", release);
    btn.addEventListener("pointercancel", release);
    btn.addEventListener("lostpointercapture", release);
    // Keyboard users press the buttons with Enter or Space.
    btn.addEventListener("click", (e) => { if (e.detail === 0) press(key); });
  });

  // Keyboard control while the demo has focus.
  const keyMap = { ArrowUp: "up", ArrowDown: "down", ArrowLeft: "left", ArrowRight: "right", Enter: "ok", Backspace: "back", Escape: "back", Home: "home", "+": "volup", "-": "voldown", PageUp: "chup", PageDown: "chdown" };
  demo.addEventListener("keydown", (e) => {
    if (e.target !== demo) return;
    const key = keyMap[e.key];
    if (!key) return;
    e.preventDefault();
    press(key);
    const btn = demo.querySelector(`.dpad [data-key="${key}"], .remote-row [data-key="${key}"]`);
    if (btn) {
      btn.classList.add("is-down");
      setTimeout(() => btn.classList.remove("is-down"), 120);
    }
  });

  // D-pad and touchpad switch.
  const modeSwitch = demo.querySelector(".mode-switch");
  const dpad = document.getElementById("dpad");
  const pad = document.getElementById("touchpad");
  demo.querySelectorAll(".mode").forEach((m) => {
    m.addEventListener("click", () => {
      const isPad = m.dataset.mode === "pad";
      modeSwitch.classList.toggle("is-pad", isPad);
      demo.querySelectorAll(".mode").forEach((o) => {
        o.classList.toggle("is-on", o === m);
        o.setAttribute("aria-selected", String(o === m));
      });
      dpad.hidden = isPad;
      pad.hidden = !isPad;
      buzz(6);
    });
  });

  // Touchpad: swipe to move, keep holding to repeat, tap to select.
  const trail = document.getElementById("trail");
  const SWIPE = 26;
  let start = null;
  let swiped = false;
  const moveTrail = (e) => {
    const r = pad.getBoundingClientRect();
    trail.style.left = `${e.clientX - r.left}px`;
    trail.style.top = `${e.clientY - r.top}px`;
  };
  pad.addEventListener("pointerdown", (e) => {
    e.preventDefault();
    pad.setPointerCapture(e.pointerId);
    start = { x: e.clientX, y: e.clientY };
    swiped = false;
    moveTrail(e);
    trail.classList.add("is-on");
  });
  pad.addEventListener("pointermove", (e) => {
    if (!start) return;
    moveTrail(e);
    if (swiped) return;
    const dx = e.clientX - start.x;
    const dy = e.clientY - start.y;
    if (Math.hypot(dx, dy) < SWIPE) return;
    const key = Math.abs(dx) > Math.abs(dy) ? (dx > 0 ? "right" : "left") : (dy > 0 ? "down" : "up");
    swiped = true;
    press(key);
    buzz(10);
    startHold(key);
  });
  const endPad = () => {
    if (!start) return;
    if (!swiped) { press("ok"); buzz(12); }
    start = null;
    stopHold();
    trail.classList.remove("is-on");
  };
  pad.addEventListener("pointerup", endPad);
  pad.addEventListener("pointercancel", () => { start = null; stopHold(); trail.classList.remove("is-on"); });
})();
