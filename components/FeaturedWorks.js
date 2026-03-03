"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";

const categories = ["All", "Branding", "Social Media", "Video", "Print"];

const works = [
  {
    id: 1,
    title: "Brand Identity System",
    category: "Branding",
    type: "image",
    src: "images/brand-identity.jpg",
    tags: ["Logo", "Branding", "Identity"],
    desc: "Complete brand identity including logo, color palette, and typography guidelines.",
  },
  {
    id: 2,
    title: "Social Media Campaign",
    category: "Social Media",
    type: "image",
    src: "images/social-media-campaign.jpg",
    tags: ["Instagram", "Campaign", "Graphics"],
    desc: "Multi-platform social media campaign with cohesive visual language.",
  },
  {
    id: 3,
    title: "Product Launch Video",
    category: "Video",
    type: "image",
    src: "images/product-launch-video.jpg",
    tags: ["Video", "Editing", "Motion"],
    desc: "High-energy product launch video with motion graphics and color grading.",
  },
  {
    id: 4,
    title: "Event Poster Series",
    category: "Print",
    type: "image",
    src: "images/event-poster-series.jpg",
    tags: ["Print", "Poster", "Layout"],
    desc: "Eye-catching event poster series with bold typography and vivid colors.",
  },
  {
    id: 5,
    title: "Logo Collection",
    category: "Branding",
    type: "image",
    src: "images/logo-collection.jpg",
    tags: ["Logo", "Minimalist", "Vector"],
    desc: "Clean, modern logo designs crafted for various industries.",
  },
  {
    id: 6,
    title: "Instagram Grid Design",
    category: "Social Media",
    type: "image",
    src: "images/instagram-design.jpg",
    tags: ["Instagram", "Content", "Strategy"],
    desc: "Cohesive Instagram grid aesthetic designed for maximum engagement.",
  },
];

function WorkCard({ work }) {
  const cardRef = useRef(null);

  const handleMouseMove = (e) => {
    const rect = cardRef.current.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    cardRef.current.style.transform = `perspective(1000px) rotateY(${x * 12}deg) rotateX(${-y * 12}deg) scale(1.02)`;
  };

  const handleMouseLeave = () => {
    cardRef.current.style.transform =
      "perspective(1000px) rotateY(0) rotateX(0) scale(1)";
  };

  return (
    <div
      ref={cardRef}
      className="group glass rounded-sm overflow-hidden cursor-pointer"
      style={{
        transition: "transform 0.4s ease",
        transformStyle: "preserve-3d",
      }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      {/* Media */}
      <div className="relative h-52 sm:h-60 overflow-hidden bg-deep-space">
        {work.type === "video" ? (
          <video
            src={work.src}
            poster={work.poster}
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
            muted
            loop
            playsInline
            onMouseEnter={(e) => e.target.play()}
            onMouseLeave={(e) => {
              e.target.pause();
              e.target.currentTime = 0;
            }}
          />
        ) : (
          <img
            src={work.src}
            alt={work.title}
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
            loading="lazy"
          />
        )}

        {/* Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-deep-space via-transparent to-transparent" />
        <div className="absolute inset-0 bg-violet-deep/0 group-hover:bg-violet-deep/30 transition-all duration-300 flex items-center justify-center">
          <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 transform translate-y-4 group-hover:translate-y-0">
            <div className="w-12 h-12 rounded-full glass flex items-center justify-center border border-violet-neon/50">
              <svg
                className="w-5 h-5 text-violet-neon"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
                />
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"
                />
              </svg>
            </div>
          </div>
        </div>

        {/* Category badge */}
        <div className="absolute top-3 left-3">
          <span className="font-mono text-[9px] tracking-widest uppercase px-2 py-1 rounded-sm bg-void/60 text-violet-neon/80 border border-violet-neon/20">
            {work.category}
          </span>
        </div>

        {/* Video indicator */}
        {work.type === "video" && (
          <div className="absolute top-3 right-3">
            <span className="font-mono text-[9px] tracking-widest uppercase px-2 py-1 rounded-sm bg-electric-blue/20 text-neon-blue border border-neon-blue/30">
              ▶ Video
            </span>
          </div>
        )}
      </div>

      {/* Content */}
      <div className="p-5">
        <h3 className="font-body font-semibold text-star-white text-base mb-1 group-hover:text-violet-neon transition-colors">
          {work.title}
        </h3>
        <p className="font-body text-star-white/40 text-xs leading-relaxed mb-4">
          {work.desc}
        </p>
        <div className="flex flex-wrap gap-2">
          {work.tags.map((tag) => (
            <span
              key={tag}
              className="font-mono text-[9px] tracking-wider text-neon-blue/70 border border-neon-blue/20 px-2 py-0.5 rounded-sm"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

export default function FeaturedWorks() {
  const sectionRef = useRef(null);
  const [activeTab, setActiveTab] = useState("All");

  const filtered =
    activeTab === "All" ? works : works.filter((w) => w.category === activeTab);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) =>
        entries.forEach(
          (e) => e.isIntersecting && e.target.classList.add("visible"),
        ),
      { threshold: 0.1 },
    );
    sectionRef.current
      ?.querySelectorAll(".reveal")
      .forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={sectionRef} className="section-padding">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="reveal mb-8">
          <p className="font-mono text-xs tracking-[0.4em] text-violet-neon/70 uppercase mb-3">
            03 / Works
          </p>
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <h2 className="font-display text-3xl sm:text-4xl md:text-5xl">
              <span className="text-star-white">Featured</span>
              <br />
              <span className="text-gradient">Projects</span>
            </h2>
          </div>
        </div>

        {/* Filter tabs */}
        <div className="reveal mb-10 flex flex-wrap gap-2">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveTab(cat)}
              className={`px-4 py-2 font-mono text-xs tracking-[0.2em] uppercase rounded-sm transition-all duration-300 ${
                activeTab === cat
                  ? "bg-gradient-to-r from-violet-bright to-electric-blue text-white"
                  : "glass-blue text-star-white/50 hover:text-star-white hover:border-violet-bright/30"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Grid */}
        <div className="reveal grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {filtered.map((work) => (
            <WorkCard key={work.id} work={work} />
          ))}
        </div>
      </div>
    </div>
  );
}
