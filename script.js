/* ==========================================================================
   HACKATHON 101 · WORKSHOP 2026 — SCRIPT.JS
   Pure ES6, zero storage, zero external dependencies.
   ========================================================================== */

/* 1. CONFIG (PLACEHOLDERS THE PRESENTER WILL EDIT) */
const CONFIG = {
  presenter: "Divya D. Sharma",
  roles: [
    "Founder, Digira",
    "Volunteer Coordinator, Vidya",
    "President, NSS Clubs",
    "Ambassador, ICSC",
    "Full Stack Developer"
  ],
  portfolio: "divyadsharma.com.np",
  github: "github.com/dds3579",
  hackathons: [
    // EDIT ME: add year/placement/one-line story for each
    { name: "ACME", note: "EDIT ME" },
    { name: "Cyberutsav", note: "EDIT ME" },
    { name: "Deerwalk (1)", note: "EDIT ME" },
    { name: "Deerwalk (2)", note: "EDIT ME" },
    { name: "Embark", note: "EDIT ME" },
    { name: "Budhanilkantha", note: "EDIT ME" },
    { name: "Global", note: "EDIT ME" },
    { name: "Catalyst 2026", note: "EDIT ME" }
  ],
  internships: ["MeroSEO", "Cozmos & Co."],
  wins: [            // EDIT ME: exactly 3
    { title: "EDIT ME", why: "EDIT ME" },
    { title: "EDIT ME", why: "EDIT ME" },
    { title: "EDIT ME", why: "EDIT ME" }
  ],
  fails: [           // EDIT ME: exactly 3
    { title: "EDIT ME", lesson: "EDIT ME" },
    { title: "EDIT ME", lesson: "EDIT ME" },
    { title: "EDIT ME", lesson: "EDIT ME" }
  ],
  lessons: ["EDIT ME", "EDIT ME", "EDIT ME", "EDIT ME", "EDIT ME"], // exactly 5
  projects: [
    { name: "Samay",             tag: "Audio forensics",   blurb: "Detects tampering in audio using ENF (electric network frequency) analysis.", details: "EDIT ME" },
    { name: "Ajima",             tag: "Water / climate",   blurb: "A platform for quality-checked groundwater recharge in Kathmandu.",             details: "EDIT ME" },
    { name: "KrishiSaathi",      tag: "Agri + IoT",        blurb: "Nepali-language farming advice backed by ESP32 sensors.",                       details: "EDIT ME" },
    { name: "AgentLens",         tag: "AI agents",         blurb: "EDIT ME",                                                                        details: "EDIT ME" },
    { name: "Sangharsa Archive", tag: "Archive / history", blurb: "EDIT ME",                                                                        details: "EDIT ME" }
  ],
  wednesdaySession: "Wednesday, one hour, online: QnA and next steps. Link in the WhatsApp group.",
  nextPhysicalSession: "Date to be decided: between 29 Poush and Magh (we will vote together)", // EDIT ME after the vote
  mentor: "Divya D. Sharma",
  feedbackLink: "EDIT ME (Google Form link)"
};

/* 2. STATE */
let currentIndex = 0;
let slides = [];
let xp = 0;
let notesMode = false;
let isAnimating = false;

/* 3. STAGE SCALING */
function fitStage() {
  const stage = document.getElementById("stage");
  if (!stage) return;
  const scale = Math.min(window.innerWidth / 1920, window.innerHeight / 1080);
  stage.style.transform = `scale(${scale})`;
}

/* 4. NAVIGATION ENGINE */
function setHacky(text, pose) {
  const sayEl = document.getElementById("hacky-say");
  const svgEl = document.getElementById("hacky-svg");
  if (sayEl && text) sayEl.textContent = text;
  if (svgEl) {
    svgEl.classList.remove("happy", "thinking", "cheer", "warning");
    svgEl.classList.add(pose || "happy");
  }
}

function triggerYellowWipe() {
  const stage = document.getElementById("stage");
  if (!stage) return;
  const wipe = document.createElement("div");
  wipe.className = "yellow-wipe";
  stage.appendChild(wipe);
  setTimeout(() => wipe.remove(), 580);
}

function goTo(index, direction) {
  if (!slides.length) return;
  const target = Math.max(0, Math.min(slides.length - 1, index));
  if (isAnimating && target === currentIndex) return;

  const prevIdx = currentIndex;
  const oldSlide = slides[prevIdx];
  const newSlide = slides[target];
  if (!newSlide) return;

  const dir = direction || (target >= prevIdx ? "next" : "prev");

  if (oldSlide && oldSlide !== newSlide) {
    isAnimating = true;
    oldSlide.classList.remove("active", "entering-left", "entering-right");
    oldSlide.classList.add(dir === "next" ? "leaving-left" : "leaving-right");

    newSlide.classList.remove("leaving-left", "leaving-right", "entering-left", "entering-right");
    void newSlide.offsetWidth; // restart CSS animations
    newSlide.classList.add("active", dir === "next" ? "entering-right" : "entering-left");

    if (newSlide.dataset.wipe === "true" || (target + 1) % 8 === 0) {
      triggerYellowWipe();
    }

    setTimeout(() => {
      oldSlide.classList.remove("leaving-left", "leaving-right");
      newSlide.classList.remove("entering-left", "entering-right");
      isAnimating = false;
    }, 500);
  } else {
    slides.forEach((s) => s.classList.remove("active"));
    void newSlide.offsetWidth;
    newSlide.classList.add("active");
  }

  currentIndex = target;

  const counterEl = document.getElementById("slide-counter");
  if (counterEl) counterEl.textContent = `${currentIndex + 1} / ${slides.length}`;

  const prevBtn = document.getElementById("btn-prev");
  const nextBtn = document.getElementById("btn-next");
  if (prevBtn) prevBtn.disabled = currentIndex === 0;
  if (nextBtn) nextBtn.disabled = currentIndex === slides.length - 1;

  setHacky(newSlide.dataset.hacky || "Let's keep going!", newSlide.dataset.pose || "happy");

  if (newSlide.id === "s63") confetti();

  const wantedHash = `#${currentIndex + 1}`;
  if (window.location.hash !== wantedHash) {
    history.replaceState(null, "", wantedHash);
  }
}

/* 5. NEXT / PREV */
function next() {
  if (currentIndex < slides.length - 1) goTo(currentIndex + 1, "next");
}

function prev() {
  if (currentIndex > 0) goTo(currentIndex - 1, "prev");
}

/* 6. INPUT HANDLERS (KEYBOARD, BUTTONS, POINTER SWIPE) */
function toggleNotes(force) {
  notesMode = typeof force === "boolean" ? force : !notesMode;
  document.body.classList.toggle("notes-open", notesMode);
}

function toggleGrid(force) {
  const overlay = document.getElementById("grid-overlay");
  if (!overlay) return;
  const open = typeof force === "boolean" ? force : overlay.classList.contains("hidden");
  if (open) {
    buildGrid();
    overlay.classList.remove("hidden");
  } else {
    overlay.classList.add("hidden");
  }
}

function initInputs() {
  const prevBtn = document.getElementById("btn-prev");
  const nextBtn = document.getElementById("btn-next");
  const fsBtn = document.getElementById("btn-fs");
  const gridBtn = document.getElementById("btn-grid");
  const gridClose = document.getElementById("grid-close");
  const notesBtn = document.getElementById("btn-notes");
  const notesExit = document.getElementById("notes-exit");
  const caseClose = document.getElementById("case-close");

  if (prevBtn) prevBtn.addEventListener("click", prev);
  if (nextBtn) nextBtn.addEventListener("click", next);
  if (fsBtn) {
    fsBtn.addEventListener("click", () => {
      if (!document.fullscreenElement) document.documentElement.requestFullscreen?.();
      else document.exitFullscreen?.();
    });
  }
  if (gridBtn) gridBtn.addEventListener("click", () => toggleGrid(true));
  if (gridClose) gridClose.addEventListener("click", () => toggleGrid(false));
  if (notesBtn) notesBtn.addEventListener("click", () => toggleNotes());
  if (notesExit) notesExit.addEventListener("click", () => toggleNotes(false));
  if (caseClose) {
    caseClose.addEventListener("click", () => {
      document.getElementById("case-overlay")?.classList.add("hidden");
    });
  }

  document.addEventListener("keydown", (e) => {
    const tag = e.target && e.target.tagName;
    if (tag === "INPUT" || tag === "TEXTAREA") return;

    if (e.key === "Escape") {
      toggleGrid(false);
      document.getElementById("case-overlay")?.classList.add("hidden");
      if (notesMode) toggleNotes(false);
      return;
    }

    if (notesMode && e.key.toLowerCase() !== "n") return;

    if (e.key === "ArrowRight" || e.key === " " || e.key === "PageDown" || e.key === "Enter") {
      if (tag === "BUTTON" && (e.key === "Enter" || e.key === " ")) return;
      e.preventDefault();
      next();
    } else if (e.key === "ArrowLeft" || e.key === "PageUp" || e.key === "Backspace") {
      e.preventDefault();
      prev();
    } else if (e.key === "Home") {
      e.preventDefault();
      goTo(0, "prev");
    } else if (e.key === "End") {
      e.preventDefault();
      goTo(slides.length - 1, "next");
    } else if (e.key.toLowerCase() === "f") {
      fsBtn?.click();
    } else if (e.key.toLowerCase() === "n") {
      toggleNotes();
    } else if (e.key.toLowerCase() === "g") {
      toggleGrid();
    }
  });

  // Pointer swipe on stage
  const stage = document.getElementById("stage");
  let startX = null;
  if (stage) {
    stage.addEventListener("pointerdown", (e) => {
      if (e.target.closest(".dnd-item, input, button, .timer, .poll")) {
        startX = null;
        return;
      }
      startX = e.clientX;
    });
    stage.addEventListener("pointerup", (e) => {
      if (startX === null) return;
      const dx = e.clientX - startX;
      startX = null;
      if (Math.abs(dx) >= 60) {
        if (dx < 0) next();
        else prev();
      }
    });
  }

  window.addEventListener("hashchange", () => {
    const num = parseInt(window.location.hash.replace("#", ""), 10);
    if (Number.isFinite(num) && num >= 1 && num <= slides.length) {
      goTo(num - 1);
    }
  });
}

/* 7. GRID MENU */
function buildGrid() {
  const container = document.getElementById("grid-menu-items");
  if (!container) return;
  container.innerHTML = "";
  slides.forEach((slide, idx) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "grid-menu-item" + (idx === currentIndex ? " current" : "");
    btn.textContent = `${idx + 1}. ${slide.dataset.title || "Slide"}`;
    btn.addEventListener("click", () => {
      toggleGrid(false);
      goTo(idx);
    });
    container.appendChild(btn);
  });
}

/* 8. NOTES MODE */
function buildNotes() {
  const list = document.getElementById("notes-list");
  if (!list) return;
  list.innerHTML = "";
  slides.forEach((slide, idx) => {
    const card = document.createElement("article");
    card.className = "notes-card";
    card.innerHTML = `
      <div style="display:flex;justify-content:space-between;align-items:center;gap:12px;">
        <h3>${idx + 1}. ${slide.dataset.title || "Slide"}</h3>
        <button class="btn btn-light" type="button" style="font-size:22px;padding:10px 18px;">Open slide</button>
      </div>
      <p>${slide.dataset.notes || ""}</p>
    `;
    card.querySelector("button")?.addEventListener("click", () => {
      toggleNotes(false);
      goTo(idx);
    });
    list.appendChild(card);
  });
}

/* 9. FILL CONFIG & DYNAMIC CONTENT */
function formatEditMe(text) {
  if (typeof text === "string" && text.includes("EDIT ME")) {
    return `<span class="edit-me">${text}</span>`;
  }
  return text;
}

function fillConfig() {
  document.querySelectorAll("[data-cfg]").forEach((el) => {
    const key = el.dataset.cfg;
    if (key === "roles") {
      el.innerHTML = "";
      CONFIG.roles.forEach((r, i) => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "chip pop-in" + (i === 0 ? " tap-hint" : "");
        btn.style.setProperty("--i", i);
        btn.dataset.detail = `${r} — Ask me about this role during the break!`;
        btn.textContent = r;
        el.appendChild(btn);
      });
      return;
    }
    if (CONFIG[key] !== undefined) {
      el.innerHTML = formatEditMe(String(CONFIG[key]));
    }
  });

  // S7: Hackathons & Internships
  const s7Hacks = document.getElementById("s7-hackathons");
  if (s7Hacks) {
    s7Hacks.innerHTML = "";
    CONFIG.hackathons.forEach((h) => {
      const card = document.createElement("button");
      card.type = "button";
      card.className = "flip";
      card.style.minHeight = "110px";
      card.innerHTML = `
        <div class="flip-inner" style="min-height:110px;">
          <div class="flip-front" style="padding:12px;font-size:26px;">🏆 ${h.name}</div>
          <div class="flip-back" style="padding:12px;font-size:24px;">${formatEditMe(h.note)}</div>
        </div>
      `;
      s7Hacks.appendChild(card);
    });
  }

  const s7Int = document.getElementById("s7-internships");
  if (s7Int) {
    s7Int.innerHTML = CONFIG.internships
      .map((i) => `<div class="card" style="padding:18px 24px;">💼 ${i}</div>`)
      .join("");
  }

  // S38: 8-Hackathon Timeline
  const s38Time = document.getElementById("s38-timeline");
  const s38Detail = document.getElementById("s38-detail");
  if (s38Time) {
    s38Time.innerHTML = "";
    CONFIG.hackathons.forEach((h, idx) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "btn btn-light pop-in" + (idx === 0 ? " tap-hint" : "");
      btn.style.setProperty("--i", idx);
      btn.textContent = `${idx + 1}. ${h.name}`;
      btn.addEventListener("click", () => {
        btn.classList.add("tapped");
        if (s38Detail) s38Detail.innerHTML = `<strong>${h.name}:</strong> ${formatEditMe(h.note)}`;
        addXP(10, btn);
      });
      s38Time.appendChild(btn);
    });
  }

  // S39: 3 Wins
  const s39Wins = document.getElementById("s39-wins");
  if (s39Wins) {
    s39Wins.innerHTML = CONFIG.wins
      .map(
        (w, i) => `
        <button class="flip ${i === 0 ? "tap-hint" : ""}" type="button">
          <div class="flip-inner">
            <div class="flip-front"><span>🏆 Win #${i + 1}</span><span>${formatEditMe(w.title)}</span></div>
            <div class="flip-back"><span>Why it worked:</span><span>${formatEditMe(w.why)}</span></div>
          </div>
        </button>`
      )
      .join("");
  }

  // S40: 3 Fails
  const s40Fails = document.getElementById("s40-fails");
  if (s40Fails) {
    s40Fails.innerHTML = CONFIG.fails
      .map(
        (f, i) => `
        <button class="flip ${i === 0 ? "tap-hint" : ""}" type="button">
          <div class="flip-inner">
            <div class="flip-front" style="background:var(--yellow-light);"><span>💥 Fail #${i + 1}</span><span>${formatEditMe(f.title)}</span></div>
            <div class="flip-back"><span>Lesson:</span><span>${formatEditMe(f.lesson)}</span></div>
          </div>
        </button>`
      )
      .join("");
  }

  // S41: Top 5 Lessons
  const s41List = document.getElementById("s41-list");
  if (s41List) {
    s41List.innerHTML = CONFIG.lessons
      .map((l, i) => `<div class="reveal-item"><strong>#${i + 1}:</strong> ${formatEditMe(l)}</div>`)
      .join("");
  }

  // S42: Case Studies + Poll
  const s42Proj = document.getElementById("s42-projects");
  const s42Poll = document.getElementById("s42-poll");
  if (s42Proj && s42Poll) {
    s42Proj.innerHTML = "";
    s42Poll.innerHTML = "";
    CONFIG.projects.forEach((p, i) => {
      const card = document.createElement("button");
      card.type = "button";
      card.className = "card card-blue pop-in" + (i === 0 ? " tap-hint" : "");
      card.style.setProperty("--i", i);
      card.style.textAlign = "left";
      card.innerHTML = `<div style="font-size:26px;color:var(--blue);">${p.tag}</div><div style="margin-top:6px;">${p.name}</div>`;
      card.addEventListener("click", () => {
        card.classList.add("tapped");
        const overlay = document.getElementById("case-overlay");
        if (!overlay) return;
        document.getElementById("case-tag").textContent = p.tag;
        document.getElementById("case-name").textContent = p.name;
        document.getElementById("case-blurb").innerHTML = formatEditMe(p.blurb);
        document.getElementById("case-details").innerHTML = formatEditMe(p.details);
        overlay.classList.remove("hidden");
        addXP(10, card);
      });
      s42Proj.appendChild(card);

      const row = document.createElement("div");
      row.className = "poll-row";
      row.innerHTML = `<button class="poll-btn" type="button">Vote: ${p.name}</button><div class="poll-track"><div class="poll-bar"></div></div><div class="poll-count">0</div>`;
      s42Poll.appendChild(row);
    });
  }
}

/* 10. REUSABLE COMPONENTS */
function initFlip() {
  document.querySelectorAll(".flip").forEach((card) => {
    card.addEventListener("click", () => {
      card.classList.add("tapped");
      card.classList.toggle("flipped");
      if (!card.dataset.xpDone) {
        card.dataset.xpDone = "1";
        addXP(10, card);
      }
    });
  });
}

function initReveal() {
  document.querySelectorAll(".reveal").forEach((wrap) => {
    const items = Array.from(wrap.querySelectorAll(".reveal-item"));
    const btn = wrap.querySelector(".reveal-next");
    let shown = 0;
    btn?.addEventListener("click", () => {
      btn.classList.add("tapped");
      if (shown < items.length) {
        items[shown].classList.add("shown");
        shown++;
        addXP(10, btn);
      }
      if (shown >= items.length) btn.textContent = "All Revealed ✓";
    });
  });
}

function initChips() {
  document.querySelectorAll(".chip-group").forEach((group) => {
    const bubble = group.parentElement?.querySelector(".chip-bubble");
    const chips = Array.from(group.querySelectorAll(".chip"));
    chips.forEach((chip) => {
      chip.addEventListener("click", () => {
        chip.classList.add("tapped");
        chips.forEach((c) => c.classList.remove("open"));
        chip.classList.add("open");
        if (bubble && chip.dataset.detail) {
          bubble.textContent = chip.dataset.detail;
        }
        if (!chip.dataset.xpDone) {
          chip.dataset.xpDone = "1";
          addXP(10, chip);
        }
      });
    });
  });
}

function initPolls() {
  document.querySelectorAll(".poll").forEach((poll) => {
    const rows = Array.from(poll.querySelectorAll(".poll-row"));
    const counts = rows.map(() => 0);

    function render() {
      const max = Math.max(1, ...counts);
      const topVal = Math.max(...counts);
      let leaderLabel = "";
      rows.forEach((row, idx) => {
        const bar = row.querySelector(".poll-bar");
        const countEl = row.querySelector(".poll-count");
        if (countEl) countEl.textContent = String(counts[idx]);
        if (bar) bar.style.width = `${(counts[idx] / max) * 100}%`;
        const isLeader = topVal > 0 && counts[idx] === topVal;
        row.classList.toggle("leader", isLeader);
        if (isLeader) leaderLabel = row.querySelector(".poll-btn")?.textContent || "";
      });
      if (poll.dataset.pollAnnounce === "true" && topVal > 0) {
        setHacky(`Leading vote: ${leaderLabel}`, "cheer");
      }
    }

    rows.forEach((row, idx) => {
      const btn = row.querySelector(".poll-btn");
      btn?.addEventListener("click", () => {
        btn.classList.add("tapped");
        counts[idx]++;
        render();
      });
    });

    poll.querySelector(".poll-reset")?.addEventListener("click", () => {
      counts.fill(0);
      render();
    });
  });
}

function initQuiz() {
  document.querySelectorAll(".quiz").forEach((quiz) => {
    const opts = Array.from(quiz.querySelectorAll(".quiz-opt"));
    const fb = quiz.querySelector(".quiz-feedback");
    opts.forEach((opt) => {
      opt.addEventListener("click", () => {
        opt.classList.add("tapped");
        opts.forEach((o) => o.classList.remove("is-correct", "is-wrong"));
        if (opt.dataset.correct === "true") {
          opt.classList.add("is-correct");
          if (fb) fb.textContent = "✓ Spot on!";
          confetti();
          addXP(10, opt);
        } else {
          opt.classList.add("is-wrong");
          if (fb) fb.textContent = "✗ Try again!";
        }
      });
    });
  });
}

function initDnd() {
  document.querySelectorAll(".dnd").forEach((dnd) => {
    const items = Array.from(dnd.querySelectorAll(".dnd-item"));
    const buckets = Array.from(dnd.querySelectorAll(".dnd-bucket"));

    items.forEach((item) => {
      item.addEventListener("pointerdown", (e) => {
        if (item.classList.contains("locked")) return;
        e.preventDefault();
        item.classList.add("tapped");
        const rect = item.getBoundingClientRect();
        const offsetX = e.clientX - rect.left;
        const offsetY = e.clientY - rect.top;

        item.classList.add("dragging");
        item.style.width = `${rect.width}px`;
        item.style.left = `${e.clientX - offsetX}px`;
        item.style.top = `${e.clientY - offsetY}px`;
        item.setPointerCapture(e.pointerId);

        const onMove = (ev) => {
          item.style.left = `${ev.clientX - offsetX}px`;
          item.style.top = `${ev.clientY - offsetY}px`;
        };

        const onUp = (ev) => {
          item.releasePointerCapture(ev.pointerId);
          item.removeEventListener("pointermove", onMove);
          item.removeEventListener("pointerup", onUp);
          item.classList.remove("dragging");
          item.style.left = "";
          item.style.top = "";
          item.style.width = "";

          const hitBucket = buckets.find((b) => {
            const br = b.getBoundingClientRect();
            return ev.clientX >= br.left && ev.clientX <= br.right && ev.clientY >= br.top && ev.clientY <= br.bottom;
          });

          if (hitBucket) {
            dnd.dispatchEvent(new CustomEvent("dnd-drop", { detail: { item, bucket: hitBucket } }));
          }
        };

        item.addEventListener("pointermove", onMove);
        item.addEventListener("pointerup", onUp);
      });
    });
  });
}

function initTimers() {
  document.querySelectorAll(".timer").forEach((timerEl) => {
    const total = parseInt(timerEl.dataset.seconds || "600", 10);
    let remaining = total;
    let intervalId = null;

    const readout = timerEl.querySelector(".timer-readout");
    const ring = timerEl.querySelector(".timer-fg");
    const radius = 108;
    const circumference = 2 * Math.PI * radius;
    if (ring) {
      ring.style.strokeDasharray = String(circumference);
      ring.style.strokeDashoffset = "0";
    }

    function draw() {
      const m = Math.floor(remaining / 60);
      const s = remaining % 60;
      if (readout) readout.textContent = `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
      if (ring) {
        const frac = 1 - remaining / total;
        ring.style.strokeDashoffset = String(circumference * frac);
      }
    }

    timerEl.querySelector(".timer-start")?.addEventListener("click", (e) => {
      e.target.classList.add("tapped");
      if (intervalId) return;
      intervalId = setInterval(() => {
        if (remaining > 0) {
          remaining--;
          draw();
        } else {
          clearInterval(intervalId);
          intervalId = null;
          confetti();
        }
      }, 1000);
    });

    timerEl.querySelector(".timer-pause")?.addEventListener("click", () => {
      clearInterval(intervalId);
      intervalId = null;
    });

    timerEl.querySelector(".timer-reset")?.addEventListener("click", () => {
      clearInterval(intervalId);
      intervalId = null;
      remaining = total;
      draw();
    });

    draw();
  });
}

function initSteppers() {
  document.querySelectorAll(".stepper").forEach((stepper) => {
    const dots = Array.from(stepper.querySelectorAll(".step-circle"));
    const box = stepper.querySelector(".stepper-box");
    const btn = stepper.querySelector(".stepper-next");
    let steps = [];
    try {
      steps = JSON.parse(box?.dataset.steps || "[]");
    } catch (_) {}
    let idx = 0;

    function update() {
      dots.forEach((d, i) => {
        d.classList.toggle("done", i < idx);
        d.classList.toggle("current", i === idx);
      });
      if (box && steps[idx]) box.textContent = steps[idx];
    }

    btn?.addEventListener("click", () => {
      btn.classList.add("tapped");
      idx = (idx + 1) % Math.max(1, dots.length);
      update();
      addXP(10, btn);
    });
  });
}

function initTickLists() {
  document.querySelectorAll(".tick-item:not(.star-row)").forEach((item) => {
    item.addEventListener("click", () => {
      item.classList.add("tapped");
      const checked = item.classList.toggle("checked");
      const box = item.querySelector(".tick-box");
      if (box) box.textContent = checked ? "✓" : "";
      if (checked) addXP(10, item);
    });
  });
}

/* 11. SPECIAL GAMES & SLIDE INTERACTIONS */
function initScopeGame() {
  const dnd = document.getElementById("s25-scope");
  if (!dnd) return;
  dnd.addEventListener("dnd-drop", (e) => {
    const { item, bucket } = e.detail;
    const expected = item.dataset.target;
    const got = bucket.dataset.bucket;
    if (expected === got) {
      item.classList.add("locked");
      bucket.querySelector(".dnd-bucket-items")?.appendChild(item);
      addXP(10, bucket);
      if (dnd.querySelectorAll(".dnd-pool .dnd-item").length === 0) confetti();
    } else {
      bucket.classList.add("is-wrong");
      setHacky("That's not the killer feature!", "warning");
      setTimeout(() => bucket.classList.remove("is-wrong"), 450);
    }
  });
}

function initTeamBuilder() {
  const dnd = document.getElementById("s27-team");
  const box = document.getElementById("s27-box");
  const status = document.getElementById("s27-status");
  if (!dnd || !box) return;
  const picked = new Set();

  dnd.addEventListener("dnd-drop", (e) => {
    const { item, bucket } = e.detail;
    const role = item.dataset.role;
    if (picked.has(role)) {
      bucket.classList.add("is-wrong");
      setHacky("Duplicate role! Pick someone with a different skill.", "warning");
      setTimeout(() => bucket.classList.remove("is-wrong"), 450);
      return;
    }
    picked.add(role);
    item.classList.add("locked");
    bucket.querySelector(".dnd-bucket-items")?.appendChild(item);
    if (status) status.textContent = `${picked.size} / 4`;
    addXP(10, bucket);
    if (picked.size === 4) {
      setHacky("Balanced Dream Team! All 4 roles covered!", "cheer");
      confetti();
    }
  });
}

function initFreezeSlider() {
  const slider = document.getElementById("s30-slider");
  const status = document.getElementById("s30-status");
  if (!slider || !status) return;
  slider.addEventListener("input", () => {
    const v = parseInt(slider.value, 10);
    if (v < 50) {
      status.textContent = `✅ ${v}% — Adding features is OK!`;
      setHacky("Build your core feature now!", "happy");
    } else {
      status.textContent = `❄️ ${v}% — FREEZE! Only fix bugs and polish!`;
      setHacky("No new features after halfway!", "warning");
    }
  });
}

function initFakeBuildGame() {
  const dnd = document.getElementById("s32-fakebuild");
  if (!dnd) return;
  dnd.addEventListener("dnd-drop", (e) => {
    const { item, bucket } = e.detail;
    if (item.dataset.target === bucket.dataset.bucket) {
      item.classList.add("locked");
      bucket.querySelector(".dnd-bucket-items")?.appendChild(item);
      addXP(10, bucket);
      if (dnd.querySelectorAll(".dnd-pool .dnd-item").length === 0) confetti();
    } else {
      bucket.classList.add("is-wrong");
      setTimeout(() => bucket.classList.remove("is-wrong"), 450);
    }
  });
}

function initBranchGame() {
  const graph = document.getElementById("s50-graph");
  const status = document.getElementById("s50-status");
  const countEl = document.getElementById("s50-count");
  if (!graph) return;

  let branched = false;
  let commits = 1;
  let prOpened = false;

  function redraw() {
    let html = `<circle cx="160" cy="80" r="16" fill="#1F5BFF" stroke="#0F1A3D" stroke-width="4"/>`;
    if (branched) {
      html += `<path d="M160 80 Q 220 175, 280 175 L 920 175" stroke="#FFC800" stroke-width="8" fill="none" stroke-linecap="round"/>`;
      for (let i = 1; i < commits; i++) {
        const cx = 280 + (i - 1) * 140;
        html += `<circle cx="${Math.min(900, cx)}" cy="175" r="16" fill="#FFC800" stroke="#0F1A3D" stroke-width="4"/>`;
      }
    }
    if (prOpened) {
      html += `<path d="M920 175 Q 1000 80, 1080 80" stroke="#19B36B" stroke-width="8" fill="none" stroke-linecap="round"/>`;
      html += `<circle cx="1080" cy="80" r="18" fill="#19B36B" stroke="#0F1A3D" stroke-width="4"/>`;
    }
    graph.innerHTML = html;
    if (countEl) countEl.textContent = String(commits);
  }

  document.getElementById("s50-branch")?.addEventListener("click", (e) => {
    e.target.classList.add("tapped");
    branched = true;
    if (status) status.textContent = "🌿 Branch created! Now commit your work safely.";
    redraw();
  });

  document.getElementById("s50-commit")?.addEventListener("click", (e) => {
    if (!branched) {
      if (status) status.textContent = "⚠️ Create a branch first — never push straight to main!";
      return;
    }
    commits++;
    if (status) status.textContent = `📸 Saved snapshot #${commits} on your branch.`;
    redraw();
    addXP(10, e.target);
  });

  document.getElementById("s50-pr")?.addEventListener("click", () => {
    if (!branched || commits < 2) {
      if (status) status.textContent = "Make at least one commit on your branch first!";
      return;
    }
    if (status) status.textContent = "📬 Pull Request opened! Ready for teammate review & merge.";
  });

  document.getElementById("s50-merge")?.addEventListener("click", (e) => {
    if (!branched) return;
    prOpened = true;
    if (status) status.textContent = "🔀 Merged cleanly into main!";
    redraw();
    confetti();
    addXP(10, e.target);
  });

  document.getElementById("s50-reset")?.addEventListener("click", () => {
    branched = false;
    commits = 1;
    prOpened = false;
    if (status) status.textContent = "Start on main → Create your own branch!";
    redraw();
  });

  redraw();
}

function initConflictDemo() {
  const msg = document.getElementById("s51-msg");
  const btnA = document.getElementById("s51-a");
  const btnB = document.getElementById("s51-b");
  const resolve = (btn, name) => {
    btn.classList.add("tapped", "is-correct");
    if (msg) msg.textContent = `✓ Conflict resolved! Kept ${name}.`;
    addXP(10, btn);
  };
  btnA?.addEventListener("click", () => resolve(btnA, "SmartBin"));
  btnB?.addEventListener("click", () => resolve(btnB, "EcoBin"));
}

function initExtraSlideToys() {
  // S1 Rocket
  const rocket = document.getElementById("s1-rocket");
  rocket?.addEventListener("click", () => {
    rocket.classList.add("tapped", "launched");
    addXP(10, rocket);
    confetti();
  });

  // S8 Pillars
  document.querySelectorAll(".s8-pillar").forEach((p) => {
    p.addEventListener("click", () => {
      p.classList.add("tapped", "card-solid-yellow");
      addXP(10, p);
    });
  });

  // S13 Star Rows
  const s13Total = document.getElementById("s13-total");
  document.querySelectorAll("#s13-scores .star-row").forEach((row) => {
    row.addEventListener("click", () => {
      row.classList.add("tapped");
      let s = (parseInt(row.dataset.stars || "3", 10) % 5) + 1;
      row.dataset.stars = String(s);
      const view = row.querySelector(".stars-view");
      if (view) view.textContent = "⭐".repeat(s) + "☆".repeat(5 - s);
      let sum = 0;
      document.querySelectorAll("#s13-scores .star-row").forEach((r) => {
        sum += parseInt(r.dataset.stars || "0", 10);
      });
      if (s13Total) s13Total.textContent = String(sum);
    });
  });

  // S16 Trophy Shelf
  let shelfCount = 0;
  const shelfText = document.getElementById("s16-shelf");
  document.querySelectorAll(".s16-badge").forEach((b) => {
    b.addEventListener("click", () => {
      if (b.dataset.placed) return;
      b.dataset.placed = "1";
      b.classList.add("tapped", "btn-yellow");
      shelfCount++;
      if (shelfText) shelfText.textContent = `${shelfCount} / 5 Badges on Shelf`;
      addXP(10, b);
      if (shelfCount === 5) confetti();
    });
  });

  // S18 Characters
  document.querySelectorAll(".s18-char").forEach((c) => {
    c.addEventListener("click", () => {
      c.classList.add("tapped");
      setHacky(c.dataset.say || "", "cheer");
      addXP(10, c);
    });
  });

  // S34 Backup Demo
  const s34Lap = document.getElementById("s34-laptop");
  const s34Msg = document.getElementById("s34-msg");
  document.getElementById("s34-crash")?.addEventListener("click", (e) => {
    e.target.classList.add("tapped");
    if (s34Lap) s34Lap.textContent = "💥💻❌";
    if (s34Msg) s34Msg.textContent = "Oh no! Live Wi-Fi died during the demo!";
  });
  document.getElementById("s34-rescue")?.addEventListener("click", (e) => {
    if (s34Lap) s34Lap.textContent = "▶️🎬✅";
    if (s34Msg) s34Msg.textContent = "Backup video saved the pitch!";
    addXP(10, e.target);
    confetti();
  });

  // S53 Race
  const track = document.getElementById("s53-track");
  document.getElementById("s53-go")?.addEventListener("click", (e) => {
    e.target.classList.add("tapped");
    if (!track) return;
    track.classList.remove("running");
    void track.offsetWidth;
    track.classList.add("running");
    addXP(10, e.target);
  });

  // S59 Calendar bounce
  document.getElementById("s59-cal")?.addEventListener("click", (e) => {
    e.currentTarget.classList.add("tapped", "is-correct");
    addXP(10, e.currentTarget);
  });

  // S62 Stars
  document.querySelectorAll(".s62-star").forEach((star) => {
    star.addEventListener("click", () => {
      const val = parseInt(star.dataset.star || "5", 10);
      document.querySelectorAll(".s62-star").forEach((s) => {
        s.classList.add("tapped");
        const sv = parseInt(s.dataset.star || "0", 10);
        s.classList.toggle("btn-yellow", sv <= val);
      });
      addXP(10, star);
    });
  });

  // S63 Tap anywhere confetti
  document.getElementById("s63-area")?.addEventListener("click", (e) => {
    e.currentTarget.classList.add("tapped");
    confetti();
  });
}

/* 12. XP SYSTEM */
function addXP(n, anchorEl) {
  xp += n;
  const valEl = document.getElementById("xp-val");
  if (valEl) valEl.textContent = String(xp);

  const stage = document.getElementById("stage");
  if (!stage || !anchorEl) return;
  const floater = document.createElement("div");
  floater.className = "xp-float";
  floater.textContent = `+${n}`;
  floater.style.left = "110px";
  floater.style.top = "92px";
  stage.appendChild(floater);
  setTimeout(() => floater.remove(), 1000);
}

/* 13. CONFETTI */
function confetti() {
  const colors = ["#1F5BFF", "#FFC800", "#0F1A3D"];
  for (let i = 0; i < 40; i++) {
    const piece = document.createElement("div");
    piece.className = "confetti-piece";
    piece.style.background = colors[i % colors.length];
    piece.style.borderRadius = i % 2 === 0 ? "50%" : "4px";
    piece.style.left = `${Math.random() * 100}vw`;
    piece.style.top = `${-20 - Math.random() * 80}px`;
    piece.style.animationDelay = `${Math.random() * 0.4}s`;
    document.body.appendChild(piece);
    setTimeout(() => piece.remove(), 2400);
  }
}

/* 14. INIT ON DOMCONTENTLOADED */
document.addEventListener("DOMContentLoaded", () => {
  slides = Array.from(document.querySelectorAll("#stage .slide"));
  fitStage();
  window.addEventListener("resize", fitStage);
  document.addEventListener("fullscreenchange", fitStage);

  fillConfig();
  buildNotes();
  initInputs();
  initFlip();
  initReveal();
  initChips();
  initPolls();
  initQuiz();
  initDnd();
  initTimers();
  initSteppers();
  initTickLists();

  initScopeGame();
  initTeamBuilder();
  initFreezeSlider();
  initFakeBuildGame();
  initBranchGame();
  initConflictDemo();
  initExtraSlideToys();

  const hashNum = parseInt(window.location.hash.replace("#", ""), 10);
  const startIndex = Number.isFinite(hashNum) && hashNum >= 1 && hashNum <= slides.length ? hashNum - 1 : 0;
  goTo(startIndex);
});
