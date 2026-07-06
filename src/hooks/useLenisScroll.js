import { useEffect } from "react";
import Lenis from "lenis";
import { usePrefersReducedMotion } from "./usePrefersReducedMotion";

export function useLenisScroll(enabled = true) {
  const prefersReducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    if (!enabled || prefersReducedMotion || typeof window === "undefined") {
      return undefined;
    }

    const lenis = new Lenis({
      duration: 1.02,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      wheelMultiplier: 0.96,
      touchMultiplier: 1.12,
    });

    let rafId = 0;
    let snapTimer = 0;
    let intentTimer = 0;
    let snapping = false;
    let lastDirection = 0;
    let wheelIntent = 0;
    let gestureStartIndex = null;
    let touchStartY = 0;

    const raf = (time) => {
      lenis.raf(time);
      rafId = window.requestAnimationFrame(raf);
    };

    rafId = window.requestAnimationFrame(raf);

    const getSections = () =>
      Array.from(document.querySelectorAll("main > section[id]")).filter((section) => section.offsetHeight > 0);

    const getNearestSectionIndex = (sections) => {
      const y = window.scrollY;
      let nearestIndex = 0;
      let nearestDistance = Infinity;

      sections.forEach((section, index) => {
        const distance = Math.abs(section.offsetTop - y);
        if (distance < nearestDistance) {
          nearestDistance = distance;
          nearestIndex = index;
        }
      });

      return nearestIndex;
    };

    const snapToCurrentSection = () => {
      if (snapping || document.body.classList.contains("race-boosting") || window.innerWidth < 768) return;

      const sections = getSections();
      if (!sections.length) return;

      const y = window.scrollY;
      const viewportHeight = window.innerHeight;
      const engine = document.querySelector("#engine");
      const direction = lastDirection || Math.sign(wheelIntent);

      if (engine) {
        const engineTop = engine.offsetTop;
        const engineBottom = engineTop + engine.offsetHeight;
        const stillInsideEngine = y >= engineTop - 12 && y < engineBottom - viewportHeight * 1.04;

        if (stillInsideEngine) return;
      }

      const anchorBias = direction > 0 ? 0.78 : direction < 0 ? 0.22 : 0.5;
      const anchor = y + viewportHeight * anchorBias;
      let targetSection =
        sections.find((section) => anchor >= section.offsetTop && anchor < section.offsetTop + section.offsetHeight) ??
        sections[sections.length - 1];

      if (targetSection.id === "engine") {
        const engineIndex = sections.indexOf(targetSection);
        const engineTop = targetSection.offsetTop;
        const engineBottom = targetSection.offsetTop + targetSection.offsetHeight;

        if (y < engineTop - 20) {
          targetSection = sections[engineIndex];
        } else if (direction > 0 && y > engineBottom - viewportHeight * 1.28 && sections[engineIndex + 1]) {
          targetSection = sections[engineIndex + 1];
        } else if (direction < 0 && y < targetSection.offsetTop + viewportHeight * 0.8) {
          targetSection = sections[engineIndex];
        } else {
          return;
        }
      }

      if (targetSection.offsetHeight > viewportHeight * 1.25) {
        const sectionIndex = sections.indexOf(targetSection);
        const sectionTop = targetSection.offsetTop;
        const sectionBottom = sectionTop + targetSection.offsetHeight;
        const readingInsideSection = y > sectionTop + viewportHeight * 0.48 && y < sectionBottom - viewportHeight * 1.12;

        if (readingInsideSection) return;

        if (direction > 0 && y > sectionBottom - viewportHeight * 1.14 && sections[sectionIndex + 1]) {
          targetSection = sections[sectionIndex + 1];
        }
      }

      if (gestureStartIndex !== null) {
        const targetIndex = sections.indexOf(targetSection);
        const minIndex = Math.max(0, gestureStartIndex - 1);
        const maxIndex = Math.min(sections.length - 1, gestureStartIndex + 1);
        if (targetIndex < minIndex || targetIndex > maxIndex) {
          targetSection = sections[Math.min(maxIndex, Math.max(minIndex, targetIndex))];
        }
      }

      const targetTop = targetSection.offsetTop;
      if (Math.abs(targetTop - y) < 30) {
        wheelIntent = 0;
        gestureStartIndex = null;
        return;
      }

      snapping = true;
      wheelIntent = 0;
      gestureStartIndex = sections.indexOf(targetSection);
      lenis.scrollTo(targetTop, {
        duration: 0.82,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      });

      window.setTimeout(() => {
        snapping = false;
      }, 820);
    };

    const scheduleSnap = (delay = 180) => {
      window.clearTimeout(snapTimer);
      snapTimer = window.setTimeout(snapToCurrentSection, delay);
    };

    const handleWheel = (event) => {
      const delta = event.deltaY;
      if (Math.abs(delta) < 1.5) return;

      if (wheelIntent === 0) {
        const sections = getSections();
        gestureStartIndex = sections.length ? getNearestSectionIndex(sections) : null;
      }

      wheelIntent += delta;
      lastDirection = Math.sign(wheelIntent || delta);

      window.clearTimeout(intentTimer);
      intentTimer = window.setTimeout(() => {
        wheelIntent = 0;
        gestureStartIndex = null;
      }, 480);

      const strength = Math.abs(wheelIntent);
      scheduleSnap(strength > 34 || Math.abs(delta) > 18 ? 120 : 190);
    };

    const handleTouchStart = (event) => {
      touchStartY = event.touches?.[0]?.clientY ?? 0;
    };

    const handleTouchEnd = (event) => {
      const endY = event.changedTouches?.[0]?.clientY ?? touchStartY;
      const delta = touchStartY - endY;
      if (Math.abs(delta) < 10) return;
      const sections = getSections();
      gestureStartIndex = sections.length ? getNearestSectionIndex(sections) : null;
      lastDirection = Math.sign(delta);
      wheelIntent = delta * 1.5;
      scheduleSnap(120);
    };

    const handleKeyDown = (event) => {
      const downKeys = ["ArrowDown", "PageDown", " "];
      const upKeys = ["ArrowUp", "PageUp"];
      if (downKeys.includes(event.key)) {
        const sections = getSections();
        gestureStartIndex = sections.length ? getNearestSectionIndex(sections) : null;
        lastDirection = 1;
        wheelIntent = 48;
        scheduleSnap(120);
      }
      if (upKeys.includes(event.key)) {
        const sections = getSections();
        gestureStartIndex = sections.length ? getNearestSectionIndex(sections) : null;
        lastDirection = -1;
        wheelIntent = -48;
        scheduleSnap(120);
      }
    };

    const handleAnchorClick = (event) => {
      const link = event.target.closest?.('a[href^="#"]');
      if (!link) return;

      const href = link.getAttribute("href");
      if (!href || href === "#") return;

      const target = document.querySelector(href);
      if (!target) return;

      event.preventDefault();
      lenis.scrollTo(target, { offset: -76, duration: 1 });
    };

    document.addEventListener("click", handleAnchorClick);
    window.addEventListener("wheel", handleWheel, { passive: true });
    window.addEventListener("touchstart", handleTouchStart, { passive: true });
    window.addEventListener("touchend", handleTouchEnd, { passive: true });
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.clearTimeout(snapTimer);
      window.clearTimeout(intentTimer);
      document.removeEventListener("click", handleAnchorClick);
      window.removeEventListener("wheel", handleWheel);
      window.removeEventListener("touchstart", handleTouchStart);
      window.removeEventListener("touchend", handleTouchEnd);
      window.removeEventListener("keydown", handleKeyDown);
      lenis.destroy();
    };
  }, [enabled, prefersReducedMotion]);
}
