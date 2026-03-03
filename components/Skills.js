"use client";

import { useEffect, useRef, useState } from "react";

const coreSkills = [
  { name: "Graphic Design", level: 95, color: "#c84dff" },
  { name: "Social Media Management", level: 90, color: "#4dc3ff" },
  { name: "Video Editing", level: 80, color: "#8b2fc9" },
  { name: "Product Design", level: 75, color: "#1a6fff" },
  { name: "Strategic Planning", level: 85, color: "#6efff8" },
  { name: "Data Analysis", level: 70, color: "#b8aaff" },
];

const software = [
  { name: "Canva", icon: "/images/canva.jpg", category: "Design" },
  { name: "Photoshop", icon: "/images/photoshop.jpg", category: "Design" },
  { name: "Figma", icon: "/images/figma.jpg", category: "UI/UX" },
  { name: "CapCut", icon: "/images/capcut.jpg", category: "Video" },
  { name: "AI Editor", icon: "/images/ai-editor.jpg", category: "AI Tools" },
  { name: "Photoroom", icon: "/images/photo-room.jpg", category: "Photo" },
];

const services = [
  {
    icon: "◈",
    title: "Brand Identity",
    desc: "Logo, color palette, typography systems",
  },
  {
    icon: "◉",
    title: "Social Media",
    desc: "Content strategy, graphics, growth",
  },
  {
    icon: "◆",
    title: "Print Design",
    desc: "Posters, flyers, layout, publications",
  },
  {
    icon: "◇",
    title: "Visual Content",
    desc: "Infographics, presentations, ads",
  },
];

export default function Skills() {
  const sectionRef = useRef(null);
  const [animated, setAnimated] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("visible");
            if (!animated) setAnimated(true);
          }
        });
      },
      { threshold: 0.1 },
    );
    sectionRef.current
      ?.querySelectorAll(".reveal")
      .forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [animated]);

  return (
    <div ref={sectionRef} className="section-padding">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="reveal mb-16">
          <p className="font-mono text-xs tracking-[0.4em] text-neon-blue/70 uppercase mb-3">
            02 / Skills
          </p>
          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl">
            <span className="text-star-white">What I </span>
            <span className="text-gradient">Bring to the Table</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20">
          {/* Skill bars */}
          <div className="reveal">
            <h3 className="font-display text-xs tracking-[0.3em] text-star-white/40 uppercase mb-8">
              Core Competencies
            </h3>
            <div className="space-y-6">
              {coreSkills.map((skill, i) => (
                <div key={i} style={{ transitionDelay: `${i * 0.08}s` }}>
                  <div className="flex justify-between items-center mb-2">
                    <span className="font-body font-medium text-star-white/80 text-sm tracking-wide">
                      {skill.name}
                    </span>
                    <span
                      className="font-mono text-xs tracking-wider"
                      style={{ color: skill.color }}
                    >
                      {skill.level}%
                    </span>
                  </div>
                  <div className="h-[3px] bg-white/5 rounded-full overflow-hidden">
                    <div
                      className="h-full rounded-full skill-bar-fill relative"
                      style={{
                        width: animated ? `${skill.level}%` : "0%",
                        background: `linear-gradient(90deg, ${skill.color}99, ${skill.color})`,
                        transitionDelay: `${i * 0.1 + 0.3}s`,
                      }}
                    >
                      <span
                        className="absolute right-0 top-1/2 -translate-y-1/2 w-2 h-2 rounded-full"
                        style={{
                          background: skill.color,
                          boxShadow: `0 0 8px ${skill.color}`,
                        }}
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Software + Services */}
          <div>
            {/* Software */}
            <div className="reveal mb-10">
              <h3 className="font-display text-xs tracking-[0.3em] text-star-white/40 uppercase mb-6">
                Tools & Software
              </h3>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                {software.map((sw, i) => (
                  <div
                    key={i}
                    className="glass-blue rounded-sm p-4 flex flex-col gap-2 group hover:border-neon-blue/30 transition-all duration-300 cursor-default"
                    style={{ transitionDelay: `${i * 0.05}s` }}
                  >
                    <img
                      src={sw.icon}
                      alt={sw.name}
                      className="w-8 h-8 object-contain"
                    />
                    <div>
                      <div className="font-body font-semibold text-star-white/90 text-sm group-hover:text-neon-blue transition-colors">
                        {sw.name}
                      </div>
                      <div className="font-mono text-[9px] text-star-white/30 tracking-widest uppercase">
                        {sw.category}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Services */}
            <div className="reveal">
              <h3 className="font-display text-xs tracking-[0.3em] text-star-white/40 uppercase mb-6">
                Services
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {services.map((svc, i) => (
                  <div
                    key={i}
                    className="glass rounded-sm p-4 group hover:border-violet-bright/40 transition-all duration-300 cursor-default relative overflow-hidden"
                  >
                    <div className="absolute inset-0 bg-gradient-to-br from-violet-bright/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                    <div className="relative">
                      <span className="text-violet-neon text-lg mb-2 block">
                        {svc.icon}
                      </span>
                      <h4 className="font-body font-semibold text-star-white/90 text-sm mb-1">
                        {svc.title}
                      </h4>
                      <p className="font-body text-star-white/40 text-xs leading-relaxed">
                        {svc.desc}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
