"use client";

import { useEffect, useRef, useState } from "react";

const titles = [
  "Graphic Designer",
  "Social Media Manager",
  "Visual Storyteller",
  "Brand Architect",
];

export default function Hero() {
  const [titleIndex, setTitleIndex] = useState(0);
  const [displayed, setDisplayed] = useState("");
  const [deleting, setDeleting] = useState(false);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    setVisible(true);
  }, []);

  // Typewriter
  useEffect(() => {
    const current = titles[titleIndex];
    let timeout;

    if (!deleting && displayed.length < current.length) {
      timeout = setTimeout(
        () => setDisplayed(current.slice(0, displayed.length + 1)),
        80,
      );
    } else if (!deleting && displayed.length === current.length) {
      timeout = setTimeout(() => setDeleting(true), 2200);
    } else if (deleting && displayed.length > 0) {
      timeout = setTimeout(() => setDisplayed(displayed.slice(0, -1)), 45);
    } else if (deleting && displayed.length === 0) {
      setDeleting(false);
      setTitleIndex((i) => (i + 1) % titles.length);
    }

    return () => clearTimeout(timeout);
  }, [displayed, deleting, titleIndex]);

  const scrollToAbout = () => {
    document.getElementById("about")?.scrollIntoView({ behavior: "smooth" });
  };
  const scrollToWorks = () => {
    document.getElementById("works")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="relative min-h-screen flex items-center justify-center overflow-hidden px-4">
      {/* 3D Orbit decoration */}
      <div
        className="absolute right-[5%] top-1/2 -translate-y-1/2 w-[300px] h-[300px] md:w-[450px] md:h-[450px] hidden sm:block"
        aria-hidden="true"
      >
        {/* Orbit rings */}
        <div
          className="orbit-ring absolute inset-0 spin-slow"
          style={{ borderColor: "rgba(139,47,201,0.25)" }}
        />
        <div
          className="orbit-ring absolute inset-[15%] spin-reverse"
          style={{ borderColor: "rgba(77,195,255,0.2)" }}
        />
        <div
          className="orbit-ring absolute inset-[30%]"
          style={{
            borderColor: "rgba(200,77,255,0.15)",
            animation: "spinSlow 45s linear infinite",
          }}
        />

        {/* Central avatar placeholder */}
        <div className="absolute inset-[20%] rounded-full glass-blue flex items-center justify-center glow-violet overflow-hidden">
          {/* Profile image placeholder - replace src with your actual photo */}
          <div className="w-full h-full bg-gradient-to-br from-violet-mid via-cosmic-blue to-deep-space flex items-center justify-center">
            <span className="font-display text-4xl text-gradient">
              <img
                src="/images/profile.jpeg"
                alt="Charles"
                className="object-cover"
              />
            </span>
          </div>
        </div>

        {/* Orbiting dots */}
        {[0, 72, 144, 216, 288].map((deg, i) => (
          <div
            key={i}
            className="absolute"
            style={{
              top: "50%",
              left: "50%",
              width: "8px",
              height: "8px",
              marginTop: "-4px",
              marginLeft: "-4px",
              animation: `orbit ${12 + i * 3}s linear infinite`,
              animationDelay: `${-i * 2}s`,
            }}
          >
            <div
              className="w-2 h-2 rounded-full"
              style={{
                background:
                  i % 2 === 0
                    ? "var(--color-violet-neon)"
                    : "var(--color-neon-blue)",
                boxShadow: `0 0 8px ${i % 2 === 0 ? "var(--color-violet-neon)" : "var(--color-neon-blue)"}`,
              }}
            />
          </div>
        ))}
      </div>

      {/* Main content */}
      <div className="max-w-7xl mx-auto w-full z-10">
        <div className="max-w-2xl">
          {/* Eyebrow */}
          <div
            className={`mb-6 flex items-center gap-3 transition-all duration-700 ${
              visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
            }`}
          >
            <div className="flex gap-1">
              <span className="w-1 h-1 rounded-full bg-violet-neon animate-pulse" />
              <span
                className="w-1 h-1 rounded-full bg-neon-blue animate-pulse"
                style={{ animationDelay: "0.2s" }}
              />
              <span
                className="w-1 h-1 rounded-full bg-aurora animate-pulse"
                style={{ animationDelay: "0.4s" }}
              />
            </div>
            <span className="font-mono text-xs tracking-[0.3em] text-violet-neon/80 uppercase">
              Available for freelance work
            </span>
          </div>

          {/* Name */}
          <h1
            className={`font-display text-4xl sm:text-5xl md:text-6xl lg:text-7xl leading-tight mb-4 transition-all duration-700 delay-100 ${
              visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
            }`}
          >
            <span className="text-star-white">Hello, I'm</span>
            <br />
            <span className="text-gradient">Charles.</span>
          </h1>

          {/* Typewriter title */}
          <div
            className={`font-body text-xl sm:text-2xl md:text-3xl font-light tracking-wider mb-6 h-10 transition-all duration-700 delay-200 ${
              visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
            }`}
          >
            <span className="text-neon-blue">{displayed}</span>
            <span className="animate-pulse text-violet-neon ml-0.5">|</span>
          </div>

          {/* Description */}
          <p
            className={`font-body text-star-white/60 text-base sm:text-lg leading-relaxed max-w-xl mb-10 transition-all duration-700 delay-300 ${
              visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
            }`}
          >
            Freelance Graphic Designer & Social Media Manager with a passion for
            transforming ideas into{" "}
            <span className="text-violet-neon/90">impactful visuals</span> that
            inspire, connect, and communicate effectively.
          </p>

          {/* CTA Buttons */}
          <div
            className={`flex flex-col sm:flex-row gap-4 transition-all duration-700 delay-500 ${
              visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
            }`}
          >
            <button
              onClick={scrollToWorks}
              className="group relative px-8 py-3.5 font-body font-semibold text-sm tracking-[0.2em] uppercase overflow-hidden rounded-sm"
            >
              <span className="absolute inset-0 bg-gradient-to-r from-violet-bright to-electric-blue opacity-90 group-hover:opacity-100 transition-opacity duration-300" />
              <span
                className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                style={{
                  background:
                    "linear-gradient(135deg, #1a6fff, #8b2fc9, #c84dff)",
                  backgroundSize: "200% 200%",
                }}
              />
              <span className="relative text-white flex items-center gap-2 justify-center">
                View My Work
                <svg
                  className="w-4 h-4 group-hover:translate-x-1 transition-transform"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M17 8l4 4m0 0l-4 4m4-4H3"
                  />
                </svg>
              </span>
            </button>

            <button
              onClick={scrollToAbout}
              className="group px-8 py-3.5 font-body font-semibold text-sm tracking-[0.2em] uppercase border border-violet-bright/40 text-star-white/70 hover:text-star-white hover:border-neon-blue/60 rounded-sm transition-all duration-300 hover:bg-neon-blue/5"
            >
              About Me
            </button>
          </div>

          {/* Social links */}
          <div
            className={`mt-10 flex items-center gap-6 transition-all duration-700 delay-700 ${
              visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
            }`}
          >
            <span className="font-mono text-xs text-star-white/30 tracking-widest">
              FOLLOW
            </span>
            <div className="flex gap-4">
              <a
                href="https://www.linkedin.com/in/charlesgalang"
                target="_blank"
                rel="noopener noreferrer"
                className="text-star-white/40 hover:text-neon-blue transition-colors duration-200 text-xs font-mono tracking-wider"
              >
                LinkedIn
              </a>
              <a
                href="https://instagram.com/ch4rlesn._g"
                target="_blank"
                rel="noopener noreferrer"
                className="text-star-white/40 hover:text-violet-neon transition-colors duration-200 text-xs font-mono tracking-wider"
              >
                Instagram
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 animate-bounce">
        <span className="font-mono text-[10px] tracking-[0.3em] text-star-white/30 uppercase">
          Scroll
        </span>
        <div className="w-px h-12 bg-gradient-to-b from-violet-bright/60 to-transparent" />
      </div>
    </div>
  );
}
