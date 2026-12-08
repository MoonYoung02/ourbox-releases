/* ourbox Official Site — Crisp Micro-Interactions */
(function () {
  "use strict";

  // 1. Mobile navigation toggle
  const navToggle = document.getElementById("nav-toggle");
  const mobileMenu = document.getElementById("mobile-menu");
  if (navToggle && mobileMenu) {
    navToggle.addEventListener("click", () => {
      const open = mobileMenu.classList.toggle("open");
      navToggle.setAttribute("aria-expanded", String(open));
      navToggle.textContent = open ? "닫기" : "메뉴";
    });
  }

  // 2. Smooth scroll-reveal (Toss / Apple style)
  const reveals = document.querySelectorAll(".reveal");
  if (reveals.length && "IntersectionObserver" in window) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -30px 0px" }
    );
    reveals.forEach((el) => io.observe(el));
  } else {
    reveals.forEach((el) => el.classList.add("is-visible"));
  }

  // 3. Copy buttons
  document.querySelectorAll("[data-copy-target]").forEach((btn) => {
    btn.addEventListener("click", async () => {
      const id = btn.getAttribute("data-copy-target");
      const el = id ? document.getElementById(id) : null;
      const text = el ? el.textContent.trim() : "";
      if (!text) return;
      try {
        await navigator.clipboard.writeText(text);
        const orig = btn.textContent;
        btn.classList.add("copied");
        btn.textContent = "복사됐어요";
        window.setTimeout(() => {
          btn.classList.remove("copied");
          btn.textContent = orig;
        }, 1800);
      } catch {
        if (el) {
          const range = document.createRange();
          range.selectNodeContents(el);
          const sel = window.getSelection();
          sel?.removeAllRanges();
          sel?.addRange(range);
        }
      }
    });
  });

  // 4. Tab groups
  document.querySelectorAll("[data-tabs]").forEach((group) => {
    const buttons = group.querySelectorAll(".tab-btn[data-tab]");
    const panels = group.querySelectorAll(".tab-panel[data-panel]");
    buttons.forEach((btn) => {
      btn.addEventListener("click", () => {
        const key = btn.getAttribute("data-tab");
        buttons.forEach((b) => b.classList.toggle("active", b === btn));
        panels.forEach((p) => p.classList.toggle("active", p.getAttribute("data-panel") === key));
      });
    });
  });

  // 5. Interactive Hero Product Showcase (index.html)
  const stage = document.getElementById("product-stage");
  if (stage) {
    const scenes = [
      {
        box: "가족 상자",
        title: "협재 바다 해질녘 타임랩스",
        ts: "00:18",
        comment: "아빠 여기 하늘 색깔 진짜 예쁘다 다시 보자",
        pct: 36,
        svg: `<svg viewBox="0 0 220 390" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <linearGradient id="p0" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stop-color="#2c3556"/>
              <stop offset="46%" stop-color="#c97d5d"/>
              <stop offset="68%" stop-color="#f0b67f"/>
              <stop offset="100%" stop-color="#172030"/>
            </linearGradient>
          </defs>
          <rect width="220" height="390" fill="url(#p0)"/>
          <circle cx="110" cy="212" r="28" fill="#ffe7c2" opacity="0.88"/>
          <path d="M0 248 Q60 236 125 246 T220 242 L220 390 L0 390 Z" fill="#182233" opacity="0.92"/>
          <ellipse cx="110" cy="264" rx="54" ry="5" fill="#f0b67f" opacity="0.35"/>
          <ellipse cx="110" cy="280" rx="34" ry="3.5" fill="#ffe7c2" opacity="0.22"/>
        </svg>`,
      },
      {
        box: "커플 상자",
        title: "비 오는 날 도쿄 골목 산책",
        ts: "01:12",
        comment: "라멘집 앞에서 우산 펼치던 장면 여기!",
        pct: 62,
        svg: `<svg viewBox="0 0 220 390" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <linearGradient id="p1" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stop-color="#111827"/>
              <stop offset="60%" stop-color="#1e293b"/>
              <stop offset="100%" stop-color="#0b0f17"/>
            </linearGradient>
          </defs>
          <rect width="220" height="390" fill="url(#p1)"/>
          <rect x="26" y="70" width="48" height="190" fill="#161f2e"/>
          <rect x="148" y="50" width="54" height="210" fill="#141c29"/>
          <ellipse cx="76" cy="148" rx="14" ry="18" fill="#f59e0b" opacity="0.82"/>
          <ellipse cx="144" cy="134" rx="11" ry="15" fill="#fb7185" opacity="0.72"/>
          <ellipse cx="76" cy="306" rx="22" ry="6" fill="#f59e0b" opacity="0.2"/>
          <ellipse cx="144" cy="296" rx="18" ry="5" fill="#fb7185" opacity="0.18"/>
        </svg>`,
      },
      {
        box: "가족 상자",
        title: "우리집 강아지 첫 눈 밟는 날",
        ts: "00:07",
        comment: "귀 펄럭이는 거 느리게 돌려봐",
        pct: 24,
        svg: `<svg viewBox="0 0 220 390" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <linearGradient id="p2" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stop-color="#334155"/>
              <stop offset="52%" stop-color="#64748b"/>
              <stop offset="100%" stop-color="#cbd5e1"/>
            </linearGradient>
          </defs>
          <rect width="220" height="390" fill="url(#p2)"/>
          <path d="M0 240 Q70 218 140 232 T220 224 L220 390 L0 390 Z" fill="#e2e8f0"/>
          <circle cx="54" cy="96" r="3" fill="#fff" opacity="0.8"/>
          <circle cx="152" cy="128" r="2.5" fill="#fff" opacity="0.7"/>
          <circle cx="96" cy="166" r="3" fill="#fff" opacity="0.75"/>
          <circle cx="176" cy="84" r="2" fill="#fff" opacity="0.65"/>
        </svg>`,
      },
    ];

    let activeIdx = 0;
    let is2x = false;
    const liked = new Set([0]);

    const cards = stage.querySelectorAll("[data-clip-idx]");
    const pills = stage.querySelectorAll("[data-filter-idx]");
    const artEl = stage.querySelector("#phone-art");
    const boxEl = stage.querySelector("#phone-box");
    const titleEl = stage.querySelector("#phone-title");
    const tsEl = stage.querySelector("#phone-ts");
    const commentEl = stage.querySelector("#phone-comment");
    const seekEl = stage.querySelector("#seek-fill");
    const speedBtn = stage.querySelector("#speed-btn");
    const heartBtn = stage.querySelector("#heart-btn");
    const heartLabel = stage.querySelector("#heart-label");

    function render(idx) {
      activeIdx = idx;
      const s = scenes[idx];
      cards.forEach((c) => c.classList.toggle("selected", Number(c.getAttribute("data-clip-idx")) === idx));
      if (artEl) artEl.innerHTML = s.svg;
      if (boxEl) boxEl.textContent = s.box;
      if (titleEl) titleEl.textContent = s.title;
      if (tsEl) tsEl.textContent = s.ts;
      if (commentEl) commentEl.textContent = s.comment;
      if (seekEl) seekEl.style.width = `${s.pct}%`;
      renderLike();
    }

    function renderLike() {
      const on = liked.has(activeIdx);
      if (heartBtn) heartBtn.classList.toggle("liked", on);
      if (heartLabel) heartLabel.textContent = on ? "즐겨찾기됨" : "즐겨찾기";
    }

    cards.forEach((c) => c.addEventListener("click", () => render(Number(c.getAttribute("data-clip-idx")))));
    pills.forEach((p) =>
      p.addEventListener("click", () => {
        pills.forEach((x) => x.classList.toggle("on", x === p));
        const idx = Number(p.getAttribute("data-filter-idx"));
        if (!Number.isNaN(idx) && scenes[idx]) render(idx);
      })
    );
    if (speedBtn) {
      speedBtn.addEventListener("click", () => {
        is2x = !is2x;
        speedBtn.textContent = is2x ? "2x" : "1x";
      });
    }
    if (heartBtn) {
      heartBtn.addEventListener("click", () => {
        if (liked.has(activeIdx)) liked.delete(activeIdx);
        else liked.add(activeIdx);
        renderLike();
      });
    }
    if (tsEl) {
      tsEl.addEventListener("click", () => {
        if (seekEl) seekEl.style.width = "76%";
      });
    }
    render(0);
  }

  // 6. Interactive Checklist (guest.html & tailscale.html)
  const checklistRoot = document.getElementById("guest-checklist");
  if (checklistRoot) {
    const storageKey = checklistRoot.getAttribute("data-storage-key") || "ourbox_steps_v2";
    const checks = Array.from(checklistRoot.querySelectorAll("input[type='checkbox'][data-step]"));
    const fill = document.getElementById("guest-progress-fill");
    const label = document.getElementById("guest-progress-label");

    let saved = {};
    try {
      saved = JSON.parse(localStorage.getItem(storageKey) || "{}");
    } catch {
      saved = {};
    }

    function update() {
      let done = 0;
      const state = {};
      checks.forEach((cb) => {
        const key = cb.getAttribute("data-step");
        state[key] = cb.checked;
        if (cb.checked) done += 1;
        const card = cb.closest(".step-card");
        if (card) card.classList.toggle("done", cb.checked);
      });
      const pct = checks.length ? Math.round((done / checks.length) * 100) : 0;
      if (fill) fill.style.width = `${pct}%`;
      if (label) {
        label.textContent =
          done === checks.length
            ? `모두 끝났어요 (${done}/${checks.length})`
            : `${done} / ${checks.length} 완료`;
      }
      try {
        localStorage.setItem(storageKey, JSON.stringify(state));
      } catch {
        // ignore
      }
    }

    checks.forEach((cb) => {
      const key = cb.getAttribute("data-step");
      if (saved[key]) cb.checked = true;
      cb.addEventListener("change", update);
    });
    update();
  }

  // 7. OS-aware hero CTA emphasis & post-download installation guide
  const hostHeroBtn = document.querySelector('[data-hero-cta="host"]');
  const guestHeroBtn = document.querySelector('[data-hero-cta="guest"]');
  if (hostHeroBtn && guestHeroBtn && /Android/i.test(navigator.userAgent || "")) {
    hostHeroBtn.classList.remove("btn-primary");
    hostHeroBtn.classList.add("btn-soft");
    guestHeroBtn.classList.remove("btn-soft");
    guestHeroBtn.classList.add("btn-primary");
    guestHeroBtn.textContent = "Android 앱 설치하기";
  }

  document.querySelectorAll("[data-download-guide]").forEach((btn) => {
    let resetTimer = 0;
    btn.addEventListener("click", () => {
      const guideId = btn.getAttribute("data-download-guide");
      const guide = guideId ? document.getElementById(guideId) : null;
      if (!btn.dataset.origLabel) {
        btn.dataset.origLabel = btn.textContent || "";
      }
      btn.textContent = "다운로드 시작됨 ✓";
      window.clearTimeout(resetTimer);
      resetTimer = window.setTimeout(() => {
        if (btn.dataset.origLabel) {
          btn.textContent = btn.dataset.origLabel;
        }
      }, 3200);
      if (guide) {
        guide.hidden = false;
        guide.scrollIntoView({ behavior: "smooth", block: "nearest" });
      }
    });
  });

  document.querySelectorAll("[data-close-guide]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const guide = btn.closest(".dl-guide");
      if (guide) guide.hidden = true;
    });
  });
})();
