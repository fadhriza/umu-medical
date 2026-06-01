/* ============================================================
   UMU MEDICAL — GSAP interaction layer
   Core + ScrollTrigger + ScrollToPlugin + SplitText
   Mobile-first, accessible, prefers-reduced-motion aware.
   ============================================================ */
(function () {
  "use strict";

  var hasGSAP = typeof window.gsap !== "undefined";

  /* ---------- Non-GSAP UI (always works) ---------- */

  // Footer year
  var yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  // Sticky nav shadow on scroll
  var nav = document.getElementById("nav");
  function onScrollNav() {
    if (!nav) return;
    if (window.scrollY > 12) nav.classList.add("is-scrolled");
    else nav.classList.remove("is-scrolled");
  }
  onScrollNav();
  window.addEventListener("scroll", onScrollNav, { passive: true });

  /* ---------- Mobile drawer ---------- */
  var drawer = document.getElementById("drawer");
  var navToggle = document.getElementById("navToggle");
  var drawerClose = document.getElementById("drawerClose");
  var lastFocus = null;

  function openDrawer() {
    if (!drawer) return;
    lastFocus = document.activeElement;
    drawer.classList.add("is-open");
    drawer.setAttribute("aria-hidden", "false");
    if (navToggle) navToggle.setAttribute("aria-expanded", "true");
    document.body.style.overflow = "hidden";

    if (hasGSAP && !reduceMotion()) {
      gsap.fromTo(
        ".drawer__panel",
        { x: "100%" },
        { x: "0%", duration: 0.45, ease: "power3.out" }
      );
      gsap.fromTo(
        ".drawer__links a, .drawer__cta .btn",
        { x: 24, autoAlpha: 0 },
        { x: 0, autoAlpha: 1, duration: 0.35, stagger: 0.05, delay: 0.12, ease: "power2.out" }
      );
    } else {
      var panel = document.querySelector(".drawer__panel");
      if (panel) panel.style.transform = "translateX(0)";
    }
    if (drawerClose) drawerClose.focus();
  }

  function closeDrawer() {
    if (!drawer) return;
    function finish() {
      drawer.classList.remove("is-open");
      drawer.setAttribute("aria-hidden", "true");
      if (navToggle) navToggle.setAttribute("aria-expanded", "false");
      document.body.style.overflow = "";
      if (lastFocus && lastFocus.focus) lastFocus.focus();
    }
    if (hasGSAP && !reduceMotion()) {
      gsap.to(".drawer__panel", {
        x: "100%",
        duration: 0.35,
        ease: "power3.in",
        onComplete: finish
      });
    } else {
      var panel = document.querySelector(".drawer__panel");
      if (panel) panel.style.transform = "translateX(100%)";
      finish();
    }
  }

  if (navToggle) navToggle.addEventListener("click", openDrawer);
  if (drawerClose) drawerClose.addEventListener("click", closeDrawer);
  document.querySelectorAll("[data-drawer-close]").forEach(function (el) {
    el.addEventListener("click", closeDrawer);
  });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && drawer && drawer.classList.contains("is-open")) {
      closeDrawer();
    }
  });

  /* ---------- FAQ accordion (accessible) ---------- */
  document.querySelectorAll("[data-faq]").forEach(function (item) {
    var trigger = item.querySelector("[data-faq-trigger]");
    var body = item.querySelector("[data-faq-body]");
    if (!trigger || !body) return;

    trigger.addEventListener("click", function () {
      var isOpen = item.classList.contains("is-open");

      // Close siblings
      document.querySelectorAll("[data-faq].is-open").forEach(function (other) {
        if (other !== item) {
          other.classList.remove("is-open");
          var ob = other.querySelector("[data-faq-body]");
          var ot = other.querySelector("[data-faq-trigger]");
          if (ot) ot.setAttribute("aria-expanded", "false");
          if (ob) animateHeight(ob, false);
        }
      });

      item.classList.toggle("is-open", !isOpen);
      trigger.setAttribute("aria-expanded", String(!isOpen));
      animateHeight(body, !isOpen);
    });
  });

  function animateHeight(el, open) {
    if (hasGSAP && !reduceMotion()) {
      if (open) {
        gsap.set(el, { height: "auto" });
        gsap.from(el, { height: 0, duration: 0.4, ease: "power2.out" });
      } else {
        gsap.to(el, { height: 0, duration: 0.32, ease: "power2.in" });
      }
    } else {
      el.style.height = open ? "auto" : "0px";
    }
  }

  /* ---------- KTI disclosures (requirements / benefits) ---------- */
  document.querySelectorAll("[data-disclosure]").forEach(function (dis) {
    var trigger = dis.querySelector("[data-disclosure-trigger]");
    var body = dis.querySelector("[data-disclosure-body]");
    if (!trigger || !body) return;

    // Initial state: pre-opened ones already have is-open class
    if (dis.classList.contains("is-open")) {
      body.hidden = false;
    }

    trigger.addEventListener("click", function () {
      var willOpen = !dis.classList.contains("is-open");
      dis.classList.toggle("is-open", willOpen);
      trigger.setAttribute("aria-expanded", String(willOpen));
      if (willOpen) {
        body.hidden = false;
        animateHeight(body, true);
      } else {
        animateHeight(body, false);
      }
    });
  });

  function reduceMotion() {
    return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  }

  /* ============================================================
     GSAP-powered animations
     ============================================================ */
  if (!hasGSAP) return;

  gsap.registerPlugin(ScrollTrigger);
  if (window.ScrollToPlugin) gsap.registerPlugin(ScrollToPlugin);
  if (window.SplitText) gsap.registerPlugin(SplitText);

  // Mark body so CSS hides reveal elements only when JS+GSAP active
  document.documentElement.classList.add("js-anim");
  document.body.classList.add("js-anim");

  gsap.defaults({ ease: "power2.out", duration: 0.6 });

  /* ---------- Smooth anchor scrolling (offset for sticky nav) ---------- */
  if (window.ScrollToPlugin) {
    var navH = 68;
    document.querySelectorAll('a[href^="#"]').forEach(function (link) {
      link.addEventListener("click", function (e) {
        var id = link.getAttribute("href");
        if (!id || id === "#" || id.length < 2) return;
        var target = document.querySelector(id);
        if (!target) return;
        e.preventDefault();
        if (reduceMotion()) {
          target.scrollIntoView();
        } else {
          gsap.to(window, {
            duration: 0.8,
            ease: "power3.inOut",
            scrollTo: { y: target, offsetY: navH }
          });
        }
      });
    });
  }

  /* ---------- matchMedia: responsive + reduced motion ---------- */
  var mm = gsap.matchMedia();

  mm.add(
    {
      isDesktop: "(min-width: 1024px)",
      isMobile: "(max-width: 1023px)",
      reduce: "(prefers-reduced-motion: reduce)"
    },
    function (ctx) {
      var c = ctx.conditions;

      // If reduced motion: just reveal everything, skip motion.
      if (c.reduce) {
        gsap.set("[data-reveal]", { autoAlpha: 1, x: 0, y: 0, scale: 1 });
        gsap.set([".hero__title", ".section-head h2"], { autoAlpha: 1 });
        runCounters(true);
        return;
      }

      /* ---- Hero entrance (editorial line-mask reveal) ---- */
      var heroTl = gsap.timeline({ defaults: { ease: "power4.out" } });
      var heroTitle = document.querySelector(".hero__title");
      var split = null;

      heroTl
        .from(".hero__slogan", { y: 14, autoAlpha: 0, duration: 0.6 });

      if (window.SplitText && heroTitle) {
        split = new SplitText(heroTitle, {
          type: "lines",
          linesClass: "split-line",
          mask: "lines"
        });
        gsap.set(heroTitle, { autoAlpha: 1 });
        heroTl.from(
          split.lines,
          {
            yPercent: 120,
            duration: 1.1,
            ease: "expo.out",
            stagger: 0.12
          },
          "-=0.25"
        );
      } else if (heroTitle) {
        gsap.set(heroTitle, { autoAlpha: 1 });
        heroTl.from(heroTitle, { y: 30, autoAlpha: 0, duration: 0.8 }, "-=0.2");
      }

      heroTl
        .from(".hero__lead", { y: 22, autoAlpha: 0, duration: 0.7 }, "-=0.6")
        .from(".hero__actions", { y: 22, autoAlpha: 0, duration: 0.6 }, "-=0.45")
        .from(".hero__audience .chip", { y: 16, autoAlpha: 0, stagger: 0.06, duration: 0.5 }, "-=0.35")
        .from(".hero__media", { yPercent: 6, scale: 0.96, autoAlpha: 0, duration: 1 }, "-=0.85")
        .from(".hero__float", { y: 20, autoAlpha: 0, stagger: 0.15, duration: 0.5 }, "-=0.5");

      /* ---- Floating elements (gentle loop) ---- */
      gsap.utils.toArray("[data-float]").forEach(function (el, i) {
        gsap.to(el, {
          y: i % 2 === 0 ? -12 : 12,
          duration: 2.4 + i * 0.2,
          ease: "sine.inOut",
          repeat: -1,
          yoyo: true,
          delay: 1.2 + i * 0.1
        });
      });

      /* ---- Scroll reveal via batch ---- */
      ScrollTrigger.batch("[data-reveal]", {
        start: "top 88%",
        onEnter: function (els) {
          gsap.to(els, {
            autoAlpha: 1,
            x: 0,
            y: 0,
            scale: 1,
            duration: 0.7,
            stagger: 0.08,
            ease: "power3.out",
            overwrite: true
          });
        }
      });

      /* ---- Section headings: editorial line-mask reveal on scroll ---- */
      var headingSplits = [];
      if (window.SplitText) {
        gsap.utils.toArray(".section-head h2").forEach(function (h) {
          var s = new SplitText(h, { type: "lines", linesClass: "split-line", mask: "lines" });
          headingSplits.push(s);
          gsap.set(h, { autoAlpha: 1 });
          gsap.from(s.lines, {
            yPercent: 120,
            duration: 1,
            ease: "expo.out",
            stagger: 0.1,
            scrollTrigger: { trigger: h, start: "top 85%", once: true }
          });
        });
      } else {
        // Fallback: SplitText unavailable — reveal headings with a simple rise.
        gsap.utils.toArray(".section-head h2").forEach(function (h) {
          gsap.set(h, { autoAlpha: 1 });
          gsap.from(h, {
            y: 28,
            autoAlpha: 0,
            duration: 0.8,
            ease: "power3.out",
            scrollTrigger: { trigger: h, start: "top 85%", once: true }
          });
        });
      }

      /* ---- Parallax on media (desktop heavier, mobile light) ---- */
      var parallaxAmount = c.isDesktop ? 60 : 24;
      gsap.utils.toArray("[data-parallax]").forEach(function (el) {
        gsap.fromTo(
          el.querySelector("img") || el,
          { yPercent: -parallaxAmount * 0.15 },
          {
            yPercent: parallaxAmount * 0.15,
            ease: "none",
            scrollTrigger: {
              trigger: el,
              start: "top bottom",
              end: "bottom top",
              scrub: c.isDesktop ? 1 : 0.5
            }
          }
        );
      });

      /* ---- KTI timeline: line draw + steps pop ---- */
      var timelineEl = document.querySelector("[data-timeline]");
      if (timelineEl) {
        var line = timelineEl.querySelector("[data-timeline-line]");
        var steps = timelineEl.querySelectorAll("[data-step]");

        if (line) {
          gsap.set(line, { height: "100%", scaleY: 0, transformOrigin: "top" });
          gsap.to(line, {
            scaleY: 1,
            ease: "none",
            scrollTrigger: {
              trigger: timelineEl,
              start: "top 70%",
              end: "bottom 70%",
              scrub: 1
            }
          });
        }

        steps.forEach(function (step) {
          gsap.from(step, {
            x: -24,
            autoAlpha: 0,
            duration: 0.55,
            ease: "power2.out",
            scrollTrigger: { trigger: step, start: "top 85%" }
          });
          var dot = step.querySelector(".timeline__dot");
          if (dot) {
            gsap.from(dot, {
              scale: 0,
              ease: "back.out(2)",
              duration: 0.5,
              scrollTrigger: { trigger: step, start: "top 85%" }
            });
          }
        });
      }

      /* ---- CTA pulse ---- */
      var ctaPulse = document.getElementById("ctaPulse");
      if (ctaPulse) {
        gsap.to(ctaPulse, {
          scale: 1.03,
          duration: 1.1,
          ease: "sine.inOut",
          repeat: -1,
          yoyo: true
        });
      }

      // FAB subtle elevation pulse
      gsap.fromTo(
        "#fab",
        { boxShadow: "0 14px 34px rgba(86,130,89,0.28)" },
        {
          boxShadow: "0 14px 44px rgba(86,130,89,0.5)",
          duration: 1.4,
          ease: "sine.inOut",
          repeat: -1,
          yoyo: true
        }
      );

      /* ---- Counters ---- */
      runCounters(false);

      return function cleanup() {
        if (split && split.revert) split.revert();
        headingSplits.forEach(function (s) {
          if (s && s.revert) s.revert();
        });
      };
    }
  );

  /* ---------- Animated counters ---------- */
  function runCounters(immediate) {
    document.querySelectorAll("[data-count]").forEach(function (el) {
      var target = parseFloat(el.getAttribute("data-count")) || 0;
      var suffix = el.getAttribute("data-suffix") || "";

      if (immediate) {
        el.textContent = target + suffix;
        return;
      }

      var obj = { val: 0 };
      gsap.to(obj, {
        val: target,
        duration: 1.6,
        ease: "power2.out",
        scrollTrigger: { trigger: el, start: "top 90%", once: true },
        onUpdate: function () {
          el.textContent = Math.round(obj.val) + suffix;
        }
      });
    });
  }

  /* ---------- Refresh after images load (layout shift safety) ---------- */
  window.addEventListener("load", function () {
    ScrollTrigger.refresh();
  });
})();
