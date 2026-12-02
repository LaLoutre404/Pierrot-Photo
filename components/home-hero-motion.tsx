"use client";

import { useEffect } from "react";

export function HomeHeroMotion() {
  useEffect(() => {
    const stage = document.querySelector<HTMLElement>(".home-hero-stage");
    const hero = document.querySelector<HTMLElement>(".home-hero");
    const header = document.querySelector<HTMLElement>(".site-header");
    const wordmark = header?.querySelector<HTMLElement>(".wordmark");
    const content = hero?.querySelector<HTMLElement>(".home-hero__content");
    const scrollLink = hero?.querySelector<HTMLAnchorElement>(".home-hero__scroll");
    if (!stage || !hero || !header || !wordmark || !content || !scrollLink) return;

    const image = hero.querySelector("img");
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      hero.classList.add("is-ready", "is-content-visible");
      hero.style.setProperty("--hero-reveal", "1");
      return;
    }

    let frame = 0;
    const update = () => {
      frame = 0;
      const heroBounds = hero.getBoundingClientRect();
      const parent = wordmark.offsetParent as HTMLElement | null;
      const parentBounds = parent?.getBoundingClientRect();
      if (!parentBounds) return;
      const logoCenterX = parentBounds.left + wordmark.offsetLeft + wordmark.offsetWidth / 2;
      const logoCenterY = parentBounds.top + wordmark.offsetTop + wordmark.offsetHeight / 2;
      const scrollDistance = Math.max(1, stage.offsetHeight - hero.offsetHeight);
      const travel = Math.max(0, header.offsetHeight - stage.getBoundingClientRect().top);
      const progress = Math.min(1, travel / scrollDistance);
      const logoProgress = Math.min(1, progress / 0.55);
      const revealProgress = Math.min(1, Math.max(0, (progress - 0.58) / 0.27));
      const remaining = 1 - logoProgress;
      const scale = Math.min(2.7, (window.innerWidth * 0.75) / wordmark.offsetWidth);
      const dx = (window.innerWidth / 2 - logoCenterX) * remaining;
      const dy = (heroBounds.top + heroBounds.height / 2 - logoCenterY) * remaining;

      wordmark.style.transform = `translate3d(${dx}px, ${dy}px, 0) scale(${1 + (scale - 1) * remaining})`;
      content.style.opacity = String(revealProgress);
      content.inert = revealProgress < 0.95;
      scrollLink.inert = revealProgress < 0.95;
      hero.style.setProperty("--hero-reveal", String(revealProgress));
      hero.classList.toggle("is-content-visible", revealProgress >= 0.95);
      hero.style.setProperty("--hero-parallax", `${progress * Math.min(heroBounds.height * 0.18, 140)}px`);
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);

    const reveal = () => hero.classList.add("is-ready");
    if (!image || (image.complete && image.naturalWidth > 0)) reveal();
    else {
      image.addEventListener("load", reveal, { once: true });
      image.addEventListener("error", reveal, { once: true });
    }
    const revealTimeout = window.setTimeout(reveal, 5000);

    return () => {
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      if (frame) cancelAnimationFrame(frame);
      window.clearTimeout(revealTimeout);
      image?.removeEventListener("load", reveal);
      image?.removeEventListener("error", reveal);
      wordmark.style.removeProperty("transform");
      content.style.removeProperty("opacity");
      content.inert = false;
      scrollLink.inert = false;
      hero.classList.remove("is-content-visible");
      hero.style.removeProperty("--hero-parallax");
      hero.style.removeProperty("--hero-reveal");
    };
  }, []);
  return null;
}
