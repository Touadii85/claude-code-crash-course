// HeroTerminal — Terminal / code-editor aesthetic
export default function HeroTerminal() {
  return (
    <section className="relative py-24 md:py-32 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute -top-60 right-0 w-[600px] h-[600px] bg-gradient-to-bl from-[#d97757]/10 to-transparent rounded-full blur-3xl animate-pulse-slow" />
        <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-gradient-to-tr from-[#6a9bcc]/10 to-transparent rounded-full blur-3xl animate-float-delayed" />
        <div className="absolute inset-0 bg-[linear-gradient(to_right,var(--border)_1px,transparent_1px),linear-gradient(to_bottom,var(--border)_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_70%_60%_at_50%_0%,#000_50%,transparent_100%)] opacity-30" />
      </div>

      <div className="relative z-10 grid lg:grid-cols-2 gap-16 items-center">
        {/* Left: text */}
        <div>
          {/* Terminal prompt badge */}
          <div className="inline-flex items-center gap-2 font-mono text-sm text-[var(--accent)] mb-8 animate-fade-in">
            <span className="text-[var(--slate-light)]">$</span>
            <span className="animate-gradient bg-gradient-to-r from-[#d97757] to-[#e8956e] bg-clip-text text-transparent bg-[length:200%_auto]">claude hooks --browse</span>
            <span className="w-2 h-4 bg-[var(--accent)] animate-pulse inline-block ml-1" />
          </div>

          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-[var(--foreground)] leading-[1.05] tracking-tight mb-6 animate-slide-up stagger-1">
            Extend{' '}
            <span className="bg-gradient-to-r from-[#d97757] via-[#e8956e] to-[#d97757] bg-clip-text text-transparent bg-[length:200%_auto] animate-gradient">
              Claude Code
            </span>
            <br />
            with community{' '}
            <span className="relative">
              hooks
              <svg className="absolute -bottom-1 left-0 w-full h-2" viewBox="0 0 100 8" fill="none">
                <path d="M0 6 Q25 2 50 6 T100 6" stroke="#d97757" strokeWidth="2" strokeLinecap="round" className="animate-draw" strokeOpacity="0.5" />
              </svg>
            </span>
          </h1>

          <p className="text-lg text-[var(--slate-light)] mb-10 leading-relaxed animate-fade-in-up stagger-2">
            HookHub is the open registry for Claude Code hooks — automation scripts that run before and after every AI action in your editor.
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
              Submit a Hook
            </button>
          </div>

          <div className="flex gap-8 mt-12 pt-8 border-t border-[var(--border)] animate-fade-in stagger-5">
            {[['50+', 'Hooks'], ['1.2k', 'Downloads'], ['200+', 'Contributors']].map(([v, l]) => (
              <div key={l}>
                <div className="text-2xl font-bold text-[var(--foreground)]">{v}</div>
                <div className="text-xs text-[var(--slate-light)]">{l}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Right: fake terminal window */}
        <div className="hidden lg:block animate-slide-in-left stagger-2">
          <div className="rounded-2xl overflow-hidden border border-[var(--border)] shadow-2xl bg-[var(--background)]">
            {/* Title bar */}
            <div className="flex items-center gap-2 px-4 py-3 border-b border-[var(--border)] bg-[var(--light-gray)]">
              <span className="w-3 h-3 rounded-full bg-[#ff5f57]" />
              <span className="w-3 h-3 rounded-full bg-[#febc2e]" />
              <span className="w-3 h-3 rounded-full bg-[#28c840]" />
              <span className="ml-4 text-xs text-[var(--slate-light)] font-mono">~/.claude/settings.json</span>
            </div>
            {/* Code content */}
            <div className="p-6 font-mono text-sm leading-relaxed">
              <div className="text-[var(--slate-light)]">{'{'}</div>
              <div className="pl-4">
                <span className="text-[#6a9bcc]">&quot;hooks&quot;</span>
                <span className="text-[var(--foreground)]">{': {'}</span>
              </div>
              <div className="pl-8">
                <span className="text-[#6a9bcc]">&quot;PreToolUse&quot;</span>
                <span className="text-[var(--foreground)]">{': ['}</span>
              </div>
              <div className="pl-12 text-[#788c5d]">{'{'}</div>
              <div className="pl-16">
                <span className="text-[#6a9bcc]">&quot;matcher&quot;</span>
                <span className="text-[var(--foreground)]">{': '}</span>
                <span className="text-[#d97757]">&quot;Bash&quot;</span>
              </div>
              <div className="pl-16">
                <span className="text-[#6a9bcc]">&quot;hooks&quot;</span>
                <span className="text-[var(--foreground)]">{': ['}</span>
              </div>
              <div className="pl-20 text-[#788c5d]">{'{'}</div>
              <div className="pl-24">
                <span className="text-[#6a9bcc]">&quot;type&quot;</span>
                <span className="text-[var(--foreground)]">{': '}</span>
                <span className="text-[#d97757]">&quot;command&quot;</span>
              </div>
              <div className="pl-24">
                <span className="text-[#6a9bcc]">&quot;command&quot;</span>
                <span className="text-[var(--foreground)]">{': '}</span>
                <span className="text-[#d97757]">&quot;my-hook.py&quot;</span>
              </div>
              <div className="pl-20 text-[#788c5d]">{'}'}</div>
              <div className="pl-16 text-[var(--foreground)]">{']'}</div>
              <div className="pl-12 text-[#788c5d]">{'}'}</div>
              <div className="pl-8 text-[var(--foreground)]">{']'}</div>
              <div className="pl-4 text-[var(--foreground)]">{'}'}</div>
              <div className="text-[var(--slate-light)]">{'}'}</div>
              {/* blinking cursor line */}
              <div className="mt-3 flex items-center gap-1">
                <span className="text-[var(--accent)]">$</span>
                <span className="w-2 h-4 bg-[var(--accent)] animate-pulse" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
