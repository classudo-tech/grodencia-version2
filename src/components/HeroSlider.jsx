import { useState, useEffect, useRef } from "react";
import { Link } from "react-router-dom";

const slides = [
  {
    img: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&q=80&w=2675",
    tag: "Luxury Construction",
    headline: "Crafting Spaces\nBeyond Imagination",
    sub: "Where architecture meets artistry.",
    align: "left",
  },
  {
    img: "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&q=80&w=2800",
    tag: "Interior Design",
    headline: "Sovereign\nInteriors",
    sub: "Every detail, a statement of refinement.",
    align: "center",
  },
  {
    img: "https://images.unsplash.com/photo-1613977257363-707ba9348227?auto=format&fit=crop&q=80&w=2670",
    tag: "Bespoke Villas",
    headline: "Built for\nLegacy",
    sub: "Residences that endure generations.",
    align: "right",
  },
  {
    img: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&q=80&w=2653",
    tag: "Premium Materials",
    headline: "Grade-A\nExcellence",
    sub: "Sourced from the world's finest quarries.",
    align: "left",
  },
];

const DURATION = 5000;

export default function HeroSlider() {
  const [current, setCurrent] = useState(0);
  const [prev, setPrev] = useState(null);
  const [animating, setAnimating] = useState(false);
  const [progress, setProgress] = useState(0);
  const timerRef = useRef(null);
  const progressRef = useRef(null);

  const goTo = (idx) => {
    if (animating || idx === current) return;
    setPrev(current);
    setAnimating(true);
    setCurrent(idx);
    setProgress(0);
    setTimeout(() => {
      setPrev(null);
      setAnimating(false);
    }, 900);
  };

  const next = () => goTo((current + 1) % slides.length);

  // Auto-advance
  useEffect(() => {
    timerRef.current = setTimeout(next, DURATION);
    return () => clearTimeout(timerRef.current);
  }, [current]);

  // Progress bar
  useEffect(() => {
    setProgress(0);
    const start = performance.now();
    const tick = (now) => {
      const pct = Math.min(((now - start) / DURATION) * 100, 100);
      setProgress(pct);
      if (pct < 100) progressRef.current = requestAnimationFrame(tick);
    };
    progressRef.current = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(progressRef.current);
  }, [current]);

  const slide = slides[current];
  const alignClass =
    slide.align === "center"
      ? "items-center text-center"
      : slide.align === "right"
        ? "items-end text-right"
        : "items-start text-left";

  return (
    <section className="relative w-full h-screen overflow-hidden bg-[#00020d]">
      {/* Slides */}
      {slides.map((s, i) => (
        <div
          key={i}
          className="absolute inset-0 transition-opacity duration-900"
          style={{
            opacity: i === current ? 1 : 0,
            zIndex: i === current ? 2 : 1,
            transition: "opacity 0.9s ease-in-out",
          }}
        >
          {/* Ken Burns image */}
          <div
            className="absolute inset-0 scale-110"
            style={{
              animation:
                i === current ? "kenburns 8s ease-out forwards" : "none",
            }}
          >
            <img
              src={s.img}
              alt={s.tag}
              className="w-full h-full object-cover"
            />
          </div>
          {/* Gradient overlays */}
          <div className="absolute inset-0 bg-gradient-to-t from-[#00020d] via-[#00020d]/40 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#00020d]/60 via-transparent to-[#00020d]/30" />
        </div>
      ))}

      {/* Gold top line */}
      <div
        className="absolute top-0 left-0 w-full h-[2px] z-10"
        style={{
          background:
            "linear-gradient(to right, transparent, #c8a96b, transparent)",
        }}
      />

      {/* Content */}
      <div
        className={`absolute inset-0 z-10 flex flex-col justify-end pb-24 px-8 md:px-16 ${alignClass}`}
      >
        <div className="max-w-screen-2xl w-full mx-auto">
          <div
            className={`flex flex-col gap-4 ${slide.align === "center" ? "items-center" : slide.align === "right" ? "items-end" : "items-start"}`}
          >
            {/* Tag */}
            <div
              key={`tag-${current}`}
              className="hero-fade-up flex items-center gap-3"
              style={{ animationDelay: "0.1s" }}
            >
              <div className="w-6 h-px bg-secondary" />
              <span className="font-label uppercase tracking-[0.35em] text-secondary text-xs">
                {slide.tag}
              </span>
              <div className="w-6 h-px bg-secondary" />
            </div>

            {/* Headline */}
            <h1
              key={`h-${current}`}
              className="hero-fade-up font-headline font-bold text-white leading-[1.05] tracking-tight"
              style={{
                fontSize: "clamp(2.5rem, 6vw, 8rem)",
                animationDelay: "0.2s",
                whiteSpace: "pre-line",
              }}
            >
              {slide.headline}
            </h1>

            {/* Sub */}
            <p
              key={`sub-${current}`}
              className="hero-fade-up text-white/50 font-body font-light text-base md:text-lg"
              style={{ animationDelay: "0.35s" }}
            >
              {slide.sub}
            </p>

            {/* CTA */}
            <div
              key={`cta-${current}`}
              className="hero-fade-up flex gap-4 mt-2"
              style={{ animationDelay: "0.5s" }}
            >
              <Link to="/services">
                <button className="px-8 py-3.5 font-label uppercase tracking-widest text-xs text-white border border-secondary/60 hover:bg-secondary hover:border-secondary transition-all duration-300">
                  Explore Services
                </button>
              </Link>
              <Link
                to="/catalog"
                className="px-8 py-3.5 font-label uppercase tracking-widest text-xs text-white/60 hover:text-white transition-colors duration-300 flex items-center gap-2"
              >
                Catalog{" "}
                <span className="material-symbols-outlined text-sm">
                  arrow_forward
                </span>
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Slide counter + progress — bottom right */}
      <div className="absolute bottom-8 right-8 md:right-16 z-10 flex flex-col items-end gap-4">
        {/* Dot nav */}
        <div className="flex gap-3 items-center">
          {slides.map((_, i) => (
            <button
              key={i}
              onClick={() => goTo(i)}
              className="relative flex items-center justify-center"
            >
              <span
                className="block rounded-full transition-all duration-500"
                style={{
                  width: i === current ? "28px" : "6px",
                  height: "6px",
                  background:
                    i === current ? "#c8a96b" : "rgba(200,169,107,0.3)",
                }}
              />
            </button>
          ))}
        </div>

        {/* Counter */}
        <div className="flex items-center gap-2">
          <span className="font-headline text-secondary text-lg leading-none">
            {String(current + 1).padStart(2, "0")}
          </span>
          <div className="w-12 h-px bg-white/20 relative overflow-hidden">
            <div
              className="absolute top-0 left-0 h-full bg-secondary transition-none"
              style={{ width: `${progress}%` }}
            />
          </div>
          <span className="font-headline text-white/30 text-lg leading-none">
            {String(slides.length).padStart(2, "0")}
          </span>
        </div>
      </div>

      {/* Prev / Next arrows */}
      <button
        onClick={() => goTo((current - 1 + slides.length) % slides.length)}
        className="absolute left-4 md:left-8 top-1/2 -translate-y-1/2 z-10 w-11 h-11 border border-white/20 flex items-center justify-center text-white/60 hover:border-secondary hover:text-secondary transition-all duration-300"
      >
        <span className="material-symbols-outlined text-xl">arrow_back</span>
      </button>
      <button
        onClick={next}
        className="absolute right-4 md:right-8 top-1/2 -translate-y-1/2 z-10 w-11 h-11 border border-white/20 flex items-center justify-center text-white/60 hover:border-secondary hover:text-secondary transition-all duration-300"
      >
        <span className="material-symbols-outlined text-xl">arrow_forward</span>
      </button>

      {/* Scroll hint */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2 opacity-40">
        <span className="font-label uppercase tracking-[0.3em] text-white text-[9px]">
          Scroll
        </span>
        <div className="w-px h-8 bg-white/40 relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-1/2 bg-white animate-scroll-line" />
        </div>
      </div>
    </section>
  );
}
