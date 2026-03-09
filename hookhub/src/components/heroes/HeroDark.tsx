// HeroDark — Dark forced: always dark background regardless of system theme
export default function HeroDark() {
  return (
    <section
      className="relative py-24 md:py-32 overflow-hidden rounded-3xl my-4"
      style={{ background: '#0f0e0d', color: '#faf9f5' }}
    >
      {/* Background elements */}
      <div className="absolute inset-0 pointer-events-none rounded-3xl overflow-hidden">
        {/* Warm dark gradient */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_100%_60%_at_60%_0%,rgba(217,119,87,0.12),transparent)]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_50%_at_0%_100%,rgba(106,155,204,0.08),transparent)]" />

        {/* Grid */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_70%_50%_at_50%_0%,#000_50%,transparent_100%)]" />

        {/* Glow dots */}
        <div className="absolute top-24 right-[20%] w-2 h-2 rounded-full bg-[#d97757] animate-ping-slow opacity-80" />
        <div className="absolute top-48 right-[35%] w-1.5 h-1.5 rounded-full bg-[#6a9bcc] animate-ping-slow animation-delay-1000 opacity-60" />
        <div className="absolute bottom-24 right-[15%] w-2 h-2 rounded-full bg-[#788c5d] animate-ping-slow animation-delay-2000 opacity-60" />
      </div>

      <div className="relative z-10 grid lg:grid-cols-2 gap-12 items-center">
        {/* Left */}
        <div className="max-w-2xl">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-white/10 bg-white/5 mb-8 animate-fade-in">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#d97757] opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-[#d97757]" />
            </span>
            <span className="text-sm font-medium text-[#d97757]">Community-Powered Automation</span>
          </div>

          {/* Headline */}
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-[1.05] tracking-tight mb-6 animate-slide-up stagger-1" style={{ color: '#faf9f5' }}>
            <span className="block">Supercharge</span>
            <span className="block mt-2">Claude Code with</span>
            <span className="block mt-2 bg-gradient-to-r from-[#d97757] via-[#e8956e] to-[#f0a882] bg-clip-text text-transparent bg-[length:200%_auto] animate-gradient">
              powerful hooks
            </span>
          </h1>

          {/* Description */}
          <p className="text-lg text-white/50 mb-10 leading-relaxed animate-fade-in-up stagger-2">
            Discover, share, and install community-driven hooks that transform your AI-powered development workflow. From automated testing to smart notifications.
          </p>

          {/* CTA */}
          <div className="flex flex-wrap gap-4 animate-fade-in-up stagger-3">
            <button className="group relative px-8 py-4 bg-[#d97757] text-white font-semibold rounded-2xl overflow-hidden transition-all duration-300 hover:shadow-[0_0_50px_rgba(217,119,87,0.5)] hover:scale-[1.02]">
              <span className="relative z-10 flex items-center gap-2">
                Browse Hooks
                <svg className="w-4 h-4 transition-transform group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                </svg>
              </span>
              <div className="absolute inset-0 bg-gradient-to-r from-[#c4684a] to-[#d97757] opacity-0 group-hover:opacity-100 transition-opacity" />
            </button>
            <button className="px-8 py-4 border border-white/10 hover:border-[#d97757]/40 text-white/80 font-semibold rounded-2xl transition-all duration-300 hover:bg-white/5">
              <span className="flex items-center gap-2">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                </svg>
                Submit a Hook
              </span>
            </button>
          </div>

          {/* Stats */}
          <div className="flex gap-8 mt-12 pt-8 border-t border-white/10 animate-fade-in stagger-5">
            {[['50+', 'Hooks Available'], ['1.2k', 'Downloads'], ['200+', 'Contributors']].map(([v, l]) => (
              <div key={l}>
                <div className="text-3xl font-bold text-white">{v}</div>
                <div className="text-sm text-white/40">{l}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Right: dark glassmorphism cards */}
        <div className="hidden lg:flex items-center justify-center animate-fade-in stagger-2">
          <div className="relative w-80 space-y-3">
            {[
              { icon: '🛡', title: 'Security Monitor', cat: 'SECURITY', tag: 'PRE_TOOL_USE' },
              { icon: '⚡', title: 'Auto Test Runner', cat: 'TESTING', tag: 'POST_TOOL_USE' },
              { icon: '🔔', title: 'Slack Notifier', cat: 'INTEGRATION', tag: 'NOTIFICATION' },
            ].map(({ icon, title, cat, tag }, i) => (
              <div
                key={title}
                className="p-4 rounded-xl border border-white/10 bg-white/5 backdrop-blur-sm flex items-center gap-4 animate-slide-up"
                style={{ animationDelay: `${0.2 + i * 0.15}s` }}
              >
                <div className="w-10 h-10 rounded-lg bg-[#d97757]/20 flex items-center justify-center text-lg shrink-0">
                  {icon}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="text-sm font-medium text-white">{title}</div>
                  <div className="text-xs text-white/40 mt-0.5">{cat}</div>
                </div>
                <span className="text-xs px-2 py-0.5 rounded-full bg-[#d97757]/20 text-[#d97757] shrink-0">{tag}</span>
              </div>
            ))}
            {/* Glow effect behind cards */}
            <div className="absolute inset-0 -z-10 bg-gradient-to-b from-[#d97757]/5 to-transparent rounded-2xl blur-xl" />
          </div>
        </div>
      </div>
    </section>
  );
}
