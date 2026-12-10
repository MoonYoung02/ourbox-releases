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

  // 5. 실제 앱 화면 영상(T-53): 무음 고정, 보이는 것만 재생, 탭을 바꾸면 그 화면 영상만 재생
  const appVideos = Array.from(document.querySelectorAll("video.phone-media"));
  if (appVideos.length) {
    const reduceMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const visible = new Set();
    const canPlay = (v) => {
      const panel = v.closest(".tab-panel");
      return !reduceMotion && visible.has(v) && (!panel || panel.classList.contains("active"));
    };
    const sync = () => {
      appVideos.forEach((v) => {
        v.muted = true;
        if (canPlay(v)) {
          if (v.preload === "none") v.preload = "auto";
          const p = v.play();
          if (p && p.catch) p.catch(() => {});
        } else if (!v.paused) {
          v.pause();
        }
      });
    };
    appVideos.forEach((v) => {
      v.muted = true;
      v.removeAttribute("autoplay");
      v.addEventListener("volumechange", () => {
        if (!v.muted) v.muted = true;
      });
    });
    if ("IntersectionObserver" in window) {
      const vio = new IntersectionObserver(
        (entries) => {
          entries.forEach((e) => (e.isIntersecting ? visible.add(e.target) : visible.delete(e.target)));
          sync();
        },
        { threshold: 0.25 }
      );
      appVideos.forEach((v) => vio.observe(v));
    } else {
      appVideos.forEach((v) => visible.add(v));
      sync();
    }
    document.querySelectorAll("[data-tabs] .tab-btn").forEach((btn) => btn.addEventListener("click", () => window.setTimeout(sync, 0)));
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

// 베타 안내 pill(#faq-beta)을 누르면 해당 FAQ를 펼친다 (T-61)
(function () {
  function openHashDetails() {
    if (!location.hash) return;
    var el = document.getElementById(location.hash.slice(1));
    if (el && el.tagName === 'DETAILS') el.open = true;
  }
  window.addEventListener('hashchange', openHashDetails);
  openHashDetails();
})();
