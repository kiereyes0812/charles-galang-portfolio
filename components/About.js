'use client';

import { useEffect, useRef } from 'react';

const experiences = [
  {
    role: 'Graphic Artist',
    company: 'Anchor Hotel',
    period: '2024 – 2025',
    color: 'violet-neon',
  },
  {
    role: 'Social Media Manager',
    company: "Patriot's Roofing",
    period: '2021 – 2023',
    color: 'neon-blue',
  },
];

const stats = [
  { value: '4+', label: 'Years Experience' },
  { value: '50+', label: 'Projects Done' },
  { value: '2', label: 'Companies' },
  { value: '100%', label: 'Dedication' },
];

export default function About() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      entries => {
        entries.forEach(e => {
          if (e.isIntersecting) e.target.classList.add('visible');
        });
      },
      { threshold: 0.15 }
    );
    sectionRef.current?.querySelectorAll('.reveal').forEach(el => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={sectionRef} className="section-padding">
      <div className="max-w-7xl mx-auto">
        {/* Section header */}
        <div className="reveal mb-16">
          <p className="font-mono text-xs tracking-[0.4em] text-violet-neon/70 uppercase mb-3">01 / About</p>
          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl">
            <span className="text-star-white">The Person</span>
            <br />
            <span className="text-gradient">Behind the Work</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-start">
          {/* Left: Bio */}
          <div>
            {/* Profile card with 3D hover */}
            <div className="reveal mb-10 tilt-card group">
              <div
                className="relative glass rounded-sm p-6 sm:p-8 overflow-hidden"
                onMouseMove={e => {
                  const rect = e.currentTarget.getBoundingClientRect();
                  const x = (e.clientX - rect.left) / rect.width - 0.5;
                  const y = (e.clientY - rect.top) / rect.height - 0.5;
                  e.currentTarget.style.transform = `perspective(1000px) rotateY(${x * 10}deg) rotateX(${-y * 10}deg)`;
                }}
                onMouseLeave={e => {
                  e.currentTarget.style.transform = 'perspective(1000px) rotateY(0) rotateX(0)';
                }}
                style={{transition: 'transform 0.4s ease'}}
              >
                <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-violet-neon/50 to-transparent" />
                <div className="absolute bottom-0 right-0 w-[200px] h-[200px] rounded-full bg-violet-bright/5 blur-3xl pointer-events-none" />

                {/* Avatar placeholder */}
                <div className="flex items-start gap-5 mb-6">
                  <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-sm bg-gradient-to-br from-violet-mid to-cosmic-blue flex items-center justify-center flex-shrink-0 glow-violet">
                    <span className="font-display text-xl text-gradient">CG</span>
                  </div>
                  <div>
                    <h3 className="font-display text-lg text-star-white mb-1">Charles Galang</h3>
                    <p className="font-mono text-xs text-violet-neon/70 tracking-wider">Graphic Designer · SMM</p>
                    <p className="font-body text-star-white/40 text-xs mt-1">📍 General Santos City, Philippines</p>
                  </div>
                </div>

                <p className="font-body text-star-white/65 text-base leading-relaxed">
                  Creative and detail-oriented Graphic Designer with expertise in branding, logo design, 
                  social media graphics, poster design, and layout design. With a passion for transforming 
                  ideas into <span className="text-violet-neon/90">impactful visuals</span>, I combine 
                  creativity and precision to craft designs that inspire, connect, and communicate effectively.
                </p>

                <div className="mt-6 pt-5 border-t border-white/5 grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <a href="mailto:charles0302galang@gmail.com" className="font-mono text-xs text-star-white/40 hover:text-neon-blue transition-colors flex items-center gap-2">
                    <span className="text-violet-neon">✉</span> charles0302galang@gmail.com
                  </a>
                  <a href="tel:+639936078560" className="font-mono text-xs text-star-white/40 hover:text-neon-blue transition-colors flex items-center gap-2">
                    <span className="text-violet-neon">✆</span> +63993-607-8560
                  </a>
                </div>
              </div>
            </div>

            {/* Stats grid */}
            <div className="reveal grid grid-cols-2 sm:grid-cols-4 gap-3">
              {stats.map((s, i) => (
                <div
                  key={i}
                  className="glass-blue rounded-sm p-4 text-center"
                  style={{transitionDelay: `${i * 0.1}s`}}
                >
                  <div className="font-display text-2xl text-gradient mb-1">{s.value}</div>
                  <div className="font-body text-[10px] text-star-white/40 tracking-[0.15em] uppercase">{s.label}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Experience + Download */}
          <div>
            <div className="reveal mb-8">
              <h3 className="font-display text-sm tracking-[0.3em] text-star-white/40 uppercase mb-6">
                Work Experience
              </h3>
              <div className="space-y-4">
                {experiences.map((exp, i) => (
                  <div
                    key={i}
                    className="relative glass rounded-sm p-5 sm:p-6 overflow-hidden group hover:border-violet-bright/40 transition-all duration-300"
                    style={{transitionDelay: `${i * 0.15}s`}}
                  >
                    <div className={`absolute left-0 top-0 bottom-0 w-[2px] bg-gradient-to-b from-violet-neon to-electric-blue`} />
                    <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-r from-violet-bright/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                    <div className="flex justify-between items-start">
                      <div>
                        <h4 className="font-body font-semibold text-star-white text-base mb-1">{exp.role}</h4>
                        <p className={`font-mono text-xs text-neon-blue/80 tracking-wider`}>{exp.company}</p>
                      </div>
                      <span className="font-mono text-[10px] text-star-white/30 tracking-wider border border-white/10 px-2 py-1 rounded-sm">
                        {exp.period}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Resume download */}
            <div className="reveal">
              <div className="glass rounded-sm p-6 sm:p-8 relative overflow-hidden group hover:border-violet-bright/50 transition-all duration-300">
                <div className="absolute inset-0 bg-gradient-to-br from-violet-bright/5 via-transparent to-electric-blue/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                <div className="relative flex items-start gap-4">
                  <div className="w-12 h-12 rounded-sm bg-gradient-to-br from-violet-bright to-electric-blue flex items-center justify-center flex-shrink-0 animate-pulse-glow">
                    <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                    </svg>
                  </div>
                  <div>
                    <h4 className="font-display text-sm text-star-white mb-1">My Resume</h4>
                    <p className="font-body text-star-white/40 text-sm mb-4">Download my full CV with work history and skills.</p>
                    <a
                      href="/resume/charles-galang-resume.pdf"
                      download="Charles-Galang-Resume.pdf"
                      className="inline-flex items-center gap-2 px-5 py-2.5 bg-gradient-to-r from-violet-bright to-electric-blue text-white text-xs font-body font-semibold tracking-[0.2em] uppercase rounded-sm hover:opacity-90 transition-opacity"
                    >
                      <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                      </svg>
                      Download CV
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
