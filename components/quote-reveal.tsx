"use client";

import { useEffect, useRef } from "react";

// Adaptation du Stagger Text de Vengeance UI : le texte reste visible sans JavaScript.
export function QuoteReveal({ text, author }: { text: string; author: string }) {
  const ref = useRef<HTMLQuoteElement>(null);
  const words = text.trim().split(/\s+/).filter(Boolean);

  useEffect(() => {
    const quote = ref.current;
    if (!quote || window.matchMedia("(prefers-reduced-motion: reduce)").matches || !("IntersectionObserver" in window)) return;

    quote.classList.add("quote-reveal--pending");
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      quote.classList.add("quote-reveal--visible");
      observer.disconnect();
    }, { threshold: 0.2 });
    observer.observe(quote);
    return () => observer.disconnect();
  }, []);

  return (
    <blockquote ref={ref} className="quote-reveal">
      <p>
        <span className="quote-reveal__accessible">« {text} »</span>
        <span aria-hidden="true">« </span>
        <span aria-hidden="true">
          {words.map((word, index) => (
            <span className="quote-reveal__word" key={index} style={{ transitionDelay: `${Math.min(index, 24) * 55}ms` }}>
              {word}{" "}
            </span>
          ))}
        </span>
        <span aria-hidden="true"> »</span>
      </p>
      <cite>— {author}</cite>
    </blockquote>
  );
}
