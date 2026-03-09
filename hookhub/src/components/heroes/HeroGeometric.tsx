// HeroGeometric — Geometric / abstract: hexagonal SVG pattern + large bold type
export default function HeroGeometric() {
  return (
    <section className="relative py-24 md:py-32 overflow-hidden">
      {/* SVG hexagonal background */}
      <div className="absolute inset-0 pointer-events-none">
        <svg
          className="absolute inset-0 w-full h-full opacity-[0.04]"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <pattern id="hex-pattern" x="0" y="0" width="56" height="100" patternUnits="userSpaceOnUse">
              <polygon points="28,2 54,16 54,44 28,58 2,44 2,16" fill="none" stroke="currentColor" strokeWidth="1" />
              <polygon points="28,52 54,66 54,94 28,108 2,94 2,66" fill="none" stroke="currentColor" strokeWidth="1" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#hex-pattern)" />
        </svg>

        {/* Colour washes */}
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-[radial-gradient(circle,rgba(217,119,87,0.12)_0%,transparent_70%)] animate-pulse-slow" />
        <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-[radial-gradient(circle,rgba(106,155,204,0.10)_0%,transparent_70%)] animate-float-delayed" />

        {/* Accent line top */}
        <div className="absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-[var(--accent)]/40 to-transparent" />
      </div>

      <div className="relative z-10 grid lg:grid-cols-2 gap-12 items-center">
        {/* Left */}
        <div>
          {/* Category pills row */}
          <div className="flex flex-wrap gap-2 mb-8 animate-fade-in">
            {['SECURITY', 'WORKFLOW', 'TESTING', 'INTEGRATION', 'MONITORING'].map((cat, i) => (
              <span
                key={cat}
                className="px-3 py-1 text-xs font-medium rounded-full border border-[var(--border)] text-[var(--slate-light)] animate-fade-in"
                style={{ animationDelay: `${i * 0.08}s` }}
              >
                {cat}
              </span>
            ))}
          </div>

          {/* Giant headline */}
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-[var(--foreground)] leading-[1.05] tracking-tight mb-6 animate-slide-up stagger-1">
            Every{' '}
            <span className="relative inline-block">
              <span className="bg-gradient-to-r from-[#d97757] via-[#e8956e] to-[#d97757] bg-clip-text text-transparent bg-[length:200%_auto] animate-gradient">
                Claude Code
              </span>
            </span>
            <br />
            hook, in one place
          </h1>

          <p className="text-lg text-[var(--slate-light)] mb-10 leading-relaxed animate-fade-in-up stagger-2">
            HookHub is the open community registry for hooks — automation scripts that intercept and enhance every Claude Code tool call.
          </p>

          <div className="flex flex-wrap gap-4 animate-fade-in-up stagger-3">
            <button className="group relative px-8 py-4 bg-[var(--accent)] text-white font-semibold rounded-2xl overflow-hidden transition-all duration-300 hover:shadow-[0_0_40px_rgba(217,119,87,0.4)] hover:scale-[1.02]">
              <span className="relative z-10 flex items-center gap-2">
                Browse Hooks
                <svg className="w-4 h-4 transition-transform group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                </svg>
              </span>
              <div className="absolute inset-0 bg-gradient-to-r from-[#c4684a] to-[#d97757] opacity-0 group-hover:opacity-100 transition-opacity" />
            </button>
            <button className="px-8 py-4 border border-[var(--border)] hover:border-[var(--accent)]/40 text-[var(--foreground)] font-semibold rounded-2xl transition-all duration-300 hover:bg-[var(--accent)]/5">
              Submit a Hook
            </button>
          </div>

          <div className="flex gap-8 mt-12 pt-8 border-t border-[var(--border)] animate-fade-in stagger-5">
            {[['50+', 'Hooks'], ['1.2k', 'Downloads'], ['200+', 'Contributors']].map(([v, l]) => (
              <div key={l}>
                <div className="text-2xl font-bold text-[var(--foreground)]">{v}</div>
                <div className="text-xs text-[var(--slate-light)] mt-0.5">{l}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Right: abstract hexagonal visual */}
        <div className="hidden lg:flex items-center justify-center animate-fade-in stagger-2">
          <div className="relative w-72 h-72">
            {/* SVG hex grid cluster */}
            <svg viewBox="0 0 300 300" className="w-full h-full">
              <defs>
                <linearGradient id="hg1" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#d97757" stopOpacity="0.8" />
                  <stop offset="100%" stopColor="#c4684a" stopOpacity="0.6" />
                </linearGradient>
                <linearGradient id="hg2" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#6a9bcc" stopOpacity="0.6" />
                  <stop offset="100%" stopColor="#6a9bcc" stopOpacity="0.3" />
                </linearGradient>
                <linearGradient id="hg3" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#788c5d" stopOpacity="0.5" />
                  <stop offset="100%" stopColor="#788c5d" stopOpacity="0.2" />
                </linearGradient>
              </defs>

              {/* Center large hex */}
              <polygon points="150,80 195,105 195,155 150,180 105,155 105,105" fill="url(#hg1)" className="animate-pulse-slow" />

              {/* Surrounding hexes */}
              <polygon points="150,20 175,33 175,59 150,72 125,59 125,33" fill="url(#hg2)" opacity="0.7" />
              <polygon points="210,112 235,125 235,151 210,164 185,151 185,125" fill="url(#hg3)" opacity="0.7" />
              <polygon points="90,112 115,125 115,151 90,164 65,151 65,125" fill="url(#hg2)" opacity="0.5" />
              <polygon points="150,188 175,201 175,227 150,240 125,227 125,201" fill="url(#hg3)" opacity="0.5" />
              <polygon points="210,40 235,53 235,79 210,92 185,79 185,53" fill="url(#hg1)" opacity="0.3" />
              <polygon points="90,40 115,53 115,79 90,92 65,79 65,53" fill="url(#hg1)" opacity="0.3" />

              {/* Hook icon in center */}
              <g transform="translate(126, 96)">
                <path
                  d="M24 7.172a4 4 0 00-5.657 0l-4 4a4 4 0 105.657 5.657l1.1-1.101m-.758-4.9a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1"
                  stroke="white"
                  strokeWidth="2"
                  strokeLinecap="round"
                  fill="none"
                />
              </g>

              {/* Connecting lines */}
              <line x1="150" y1="72" x2="150" y2="80" stroke="#d97757" strokeWidth="1" strokeDasharray="2 2" opacity="0.5" />
              <line x1="185" y1="125" x2="195" y2="130" stroke="#6a9bcc" strokeWidth="1" strokeDasharray="2 2" opacity="0.5" />
              <line x1="115" y1="125" x2="105" y2="130" stroke="#788c5d" strokeWidth="1" strokeDasharray="2 2" opacity="0.5" />
            </svg>

            {/* Rotating outer ring */}
            <div className="absolute inset-0 rounded-full border border-dashed border-[var(--border)] animate-spin-slow" />
          </div>
        </div>
      </div>
    </section>
  );
}
