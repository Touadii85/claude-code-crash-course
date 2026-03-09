// HeroStats — Stats-forward design: numbers as the main visual element
export default function HeroStats() {
  const stats = [
    { value: '50+', label: 'Claude Code hooks', desc: 'ready to install', color: '#d97757' },
    { value: '1.2k', label: 'Total downloads', desc: 'and growing', color: '#6a9bcc' },
    { value: '200+', label: 'Contributors', desc: 'from the community', color: '#788c5d' },
    { value: '8', label: 'Categories', desc: 'security, workflow…', color: '#d97757' },
  ];

  return (
    <section className="relative py-24 md:py-32 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[var(--accent)]/30 to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[var(--accent)]/20 to-transparent" />
        <div className="absolute -top-40 -left-40 w-96 h-96 bg-[#d97757]/10 rounded-full blur-3xl animate-pulse-slow" />
        <div className="absolute -bottom-40 -right-40 w-96 h-96 bg-[#6a9bcc]/10 rounded-full blur-3xl animate-float-delayed" />
      </div>

      <div className="relative z-10">
        {/* Top badge */}
        <div className="flex justify-center mb-10 animate-fade-in">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[var(--accent)]/10 border border-[var(--accent)]/20">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[var(--accent)] opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-[var(--accent)]" />
            </span>
            <span className="text-sm font-medium text-[var(--accent)]">Community-Powered Automation</span>
          </div>
        </div>

        {/* Headline */}
        <div className="text-center mb-12 animate-slide-up stagger-1">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-[var(--foreground)] leading-[1.05] tracking-tight">
            The numbers behind{' '}
            <span className="bg-gradient-to-r from-[#d97757] via-[#e8956e] to-[#d97757] bg-clip-text text-transparent bg-[length:200%_auto] animate-gradient">
              Claude Code hooks
            </span>
          </h1>
          <p className="mt-5 text-lg text-[var(--slate-light)] max-w-xl mx-auto leading-relaxed">
            HookHub is the community registry for hooks — automation scripts that run seamlessly inside Claude Code.
          </p>
        </div>

        {/* Stats grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-12 animate-fade-in-up stagger-2">
          {stats.map(({ value, label, desc, color }) => (
            <div
              key={label}
              className="relative group p-6 rounded-2xl border border-[var(--border)] bg-[var(--background)] overflow-hidden transition-all duration-300 hover:border-[var(--accent)]/30 hover:shadow-lg"
            >
              <div
                className="absolute inset-0 opacity-0 group-hover:opacity-5 transition-opacity duration-300 rounded-2xl"
                style={{ background: color }}
              />
              <div className="text-4xl font-bold mb-1" style={{ color }}>{value}</div>
              <div className="text-sm font-medium text-[var(--foreground)]">{label}</div>
              <div className="text-xs text-[var(--slate-light)] mt-0.5">{desc}</div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="flex flex-wrap items-center justify-center gap-4 animate-fade-in-up stagger-3">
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
      </div>
    </section>
  );
}
