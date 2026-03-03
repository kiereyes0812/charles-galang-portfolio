'use client';

const currentYear = new Date().getFullYear();

export default function Footer() {
  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer className="relative border-t border-violet-bright/10 pt-12 pb-8 px-4 sm:px-6">
      {/* Top glow line */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-1/2 h-px bg-gradient-to-r from-transparent via-violet-neon/40 to-transparent" />

      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-10 mb-10">
          {/* Brand */}
          <div>
            <div className="font-display text-2xl text-gradient mb-3">CG</div>
            <p className="font-body text-star-white/40 text-sm leading-relaxed max-w-xs">
              Crafting visuals that connect brands with their audience through creativity and precision.
            </p>
          </div>

          {/* Navigation */}
          <div>
            <p className="font-mono text-[10px] tracking-[0.3em] text-star-white/30 uppercase mb-4">Navigate</p>
            <ul className="space-y-2">
              {[
                ['Home', 'home'],
                ['About', 'about'],
                ['Skills', 'skills'],
                ['Works', 'works'],
                ['Contact', 'contact'],
              ].map(([label, id]) => (
                <li key={id}>
                  <button
                    onClick={() => scrollTo(id)}
                    className="font-body text-sm text-star-white/40 hover:text-violet-neon transition-colors"
                  >
                    {label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <p className="font-mono text-[10px] tracking-[0.3em] text-star-white/30 uppercase mb-4">Connect</p>
            <div className="space-y-2">
              <a href="mailto:charles0302galang@gmail.com" className="block font-body text-sm text-star-white/40 hover:text-neon-blue transition-colors break-all">
                charles0302galang@gmail.com
              </a>
              <a href="https://www.linkedin.com/in/charlesgalang" target="_blank" rel="noopener noreferrer" className="block font-body text-sm text-star-white/40 hover:text-neon-blue transition-colors">
                LinkedIn
              </a>
              <a href="https://instagram.com/ch4rlesn._g" target="_blank" rel="noopener noreferrer" className="block font-body text-sm text-star-white/40 hover:text-violet-neon transition-colors">
                Instagram
              </a>
              <a href="/resume/charles-galang-resume.pdf" download className="block font-body text-sm text-star-white/40 hover:text-aurora transition-colors">
                Download Resume
              </a>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-white/5 pt-6 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="font-mono text-[10px] text-star-white/20 tracking-widest">
            © {currentYear} Charles Galang. All rights reserved.
          </p>
          <div className="flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-aurora animate-pulse" />
            <span className="font-mono text-[10px] text-star-white/20 tracking-widest">
              General Santos City, Philippines
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
