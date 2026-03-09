// HeroGrid — Split layout: text left, hook-card preview grid right
export default function HeroGrid() {
  const previewHooks = [
    { name: 'Security Scanner', cat: 'SECURITY', lang: 'Python', stars: 42, type: 'PRE_TOOL_USE' },
    { name: 'Auto Formatter', cat: 'WORKFLOW', lang: 'TypeScript', stars: 38, type: 'POST_TOOL_USE' },
    { name: 'Test Guardian', cat: 'TESTING', lang: 'Python', stars: 31, type: 'POST_TOOL_USE' },
    { name: 'Slack Notifier', cat: 'INTEGRATION', lang: 'JavaScript', stars: 28, type: 'NOTIFICATION' },
  ];

  const catColors: Record<string, string> = {
    SECURITY: '#ef4444',
    WORKFLOW: '#d97757',
    TESTING: '#6a9bcc',
    INTEGRATION: '#788c5d',
  };

  return (
    <section className="relative py-24 md:py-32 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute -top-40 right-0 w-[500px] h-[500px] bg-[#d97757]/8 rounded-full blur-3xl animate-pulse-slow" />
        <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-[#6a9bcc]/8 rounded-full blur-3xl animate-float" />
        <div className="absolute inset-0 bg-[linear-gradient(to_right,var(--border)_1px,transparent_1px),linear-gradient(to_bottom,var(--border)_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_80%_60%_at_50%_0%,#000_60%,transparent_100%)]" />
      </div>

      <div className="relative z-10 grid lg:grid-cols-[1fr_1.1fr] gap-16 items-center">
        {/* Left */}
        <div>
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[var(--accent)]/10 border border-[var(--accent)]/20 mb-8 animate-fade-in">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[var(--accent)] opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-[var(--accent)]" />
            </span>
            <span className="text-sm font-medium text-[var(--accent)]">Community-Powered Automation</span>
          </div>

          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-[var(--foreground)] leading-[1.05] tracking-tight mb-6 animate-slide-up stagger-1">
            Browse{' '}
            <span className="bg-gradient-to-r from-[#d97757] via-[#e8956e] to-[#d97757] bg-clip-text text-transparent bg-[length:200%_auto] animate-gradient">
              Claude Code
            </span>
            <br />
            hooks built by
            <br />
            the community
          </h1>

          <p className="text-lg text-[var(--slate-light)] mb-10 leading-relaxed animate-fade-in-up stagger-2">
            HookHub aggregates the best hooks — automation scripts that extend every Claude Code action — all in one place.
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
            <button className="group px-8 py-4 border border-[var(--border)] hover:border-[var(--accent)]/40 text-[var(--foreground)] font-semibold rounded-2xl transition-all duration-300 hover:bg-[var(--accent)]/5">
              <span className="flex items-center gap-2">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                </svg>
                Submit a Hook
              </span>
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

        {/* Right: hook preview cards */}
        <div className="hidden lg:block animate-fade-in stagger-2">
          <div className="grid grid-cols-2 gap-3">
            {previewHooks.map(({ name, cat, lang, stars, type }, i) => (
              <div
                key={name}
                className="group p-4 rounded-2xl border border-[var(--border)] bg-[var(--background)] hover:border-[var(--accent)]/30 transition-all duration-300 hover:shadow-lg animate-fade-in-up opacity-0"
                style={{ animationDelay: `${0.3 + i * 0.1}s` }}
              >
                <div className="flex items-start justify-between mb-3">
                  <span
                    className="text-xs px-2 py-0.5 rounded-full font-medium"
                    style={{ background: `${catColors[cat]}15`, color: catColors[cat] }}
                  >
                    {cat}
                  </span>
                  <div className="flex items-center gap-1 text-xs text-[var(--slate-light)]">
                    <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" />
                    </svg>
                    {stars}
                  </div>
                </div>
                <div className="text-sm font-medium text-[var(--foreground)] mb-1">{name}</div>
                <div className="flex items-center justify-between">
                  <span className="text-xs text-[var(--slate-light)]">{lang}</span>
                  <span className="text-xs text-[var(--accent)] font-mono">{type}</span>
                </div>
              </div>
            ))}
          </div>
          {/* "see more" hint */}
          <div className="mt-4 text-center">
            <span className="text-sm text-[var(--slate-light)]">+ 46 more hooks available</span>
          </div>
        </div>
      </div>
    </section>
  );
}
