// HeroMinimal — Minimal centered design, clean typography, no illustration
export default function HeroMinimal() {
  return (
    <section className="relative py-24 md:py-32 overflow-hidden">
      {/* Subtle radial background */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_50%_at_50%_0%,rgba(217,119,87,0.08),transparent)]" />
        <div className="absolute inset-0 bg-[linear-gradient(to_right,var(--border)_1px,transparent_1px),linear-gradient(to_bottom,var(--border)_1px,transparent_1px)] bg-[size:3rem_3rem] [mask-image:radial-gradient(ellipse_50%_60%_at_50%_50%,#000_40%,transparent_100%)] opacity-50" />
      </div>

      {/* Content — centered single column */}
      <div className="relative z-10 text-center max-w-3xl mx-auto">
        {/* Badge */}
        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-[var(--accent)]/20 bg-[var(--accent)]/5 mb-8 animate-fade-in">
          <span className="w-1.5 h-1.5 rounded-full bg-[var(--accent)] animate-ping-slow" />
          <span className="text-xs font-medium text-[var(--accent)] uppercase tracking-wider">Community-Powered Automation</span>
        </div>

        {/* Headline */}
        <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-[var(--foreground)] leading-[1.05] tracking-tight mb-6 animate-slide-up stagger-1">
          The home for{' '}
          <span className="relative">
            <span className="bg-gradient-to-r from-[#d97757] via-[#e8956e] to-[#d97757] bg-clip-text text-transparent bg-[length:200%_auto] animate-gradient">
              Claude Code
            </span>
          </span>{' '}
          hooks
        </h1>

        {/* Description */}
        <p className="text-lg md:text-xl text-[var(--slate-light)] mb-10 leading-relaxed animate-fade-in-up stagger-2">
          Discover and share community-driven hooks that supercharge your AI development workflow. Browse, install, and contribute in seconds.
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-wrap items-center justify-center gap-4 animate-fade-in-up stagger-3">
          <button className="group px-8 py-4 bg-[var(--accent)] text-white font-semibold rounded-2xl transition-all duration-300 hover:shadow-[0_0_40px_rgba(217,119,87,0.4)] hover:scale-[1.02] hover:bg-[#c4684a]">
            <span className="flex items-center gap-2">
              Browse Hooks
              <svg className="w-4 h-4 transition-transform group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
              </svg>
            </span>
          </button>
          <button className="group px-8 py-4 border border-[var(--border)] hover:border-[var(--accent)]/40 text-[var(--foreground)] font-semibold rounded-2xl transition-all duration-300 hover:bg-[var(--accent)]/5">
            <span className="flex items-center gap-2">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
              </svg>
              Submit a Hook
            </span>
          </button>
        </div>

        {/* Divider line */}
        <div className="flex items-center gap-4 my-10 animate-fade-in stagger-4">
          <div className="flex-1 h-px bg-[var(--border)]" />
          <span className="text-xs text-[var(--slate-light)] uppercase tracking-widest">Community stats</span>
          <div className="flex-1 h-px bg-[var(--border)]" />
        </div>

        {/* Stats row */}
        <div className="flex justify-center gap-12 animate-fade-in stagger-5">
          {[
            { value: '50+', label: 'Hooks' },
            { value: '1.2k', label: 'Downloads' },
            { value: '200+', label: 'Contributors' },
          ].map(({ value, label }) => (
            <div key={label} className="text-center">
              <div className="text-3xl font-bold text-[var(--foreground)]">{value}</div>
              <div className="text-sm text-[var(--slate-light)] mt-0.5">{label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
