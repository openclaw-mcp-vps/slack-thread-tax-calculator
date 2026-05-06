export default function Home() {
  return (
    <main className="min-h-screen bg-[#0d1117] text-[#c9d1d9]">
      {/* Hero */}
      <section className="max-w-3xl mx-auto px-6 pt-24 pb-20 text-center">
        <div className="inline-block bg-[#161b22] border border-[#30363d] rounded-full px-4 py-1 text-sm text-[#58a6ff] mb-6">
          For engineering managers at 50+ person companies
        </div>
        <h1 className="text-4xl sm:text-5xl font-bold text-white leading-tight mb-6">
          Your Slack threads are costing you{" "}
          <span className="text-[#58a6ff]">$47,000/year</span>
        </h1>
        <p className="text-lg text-[#8b949e] mb-4 max-w-xl mx-auto">
          Context switching, buried decisions, and scattered conversations silently drain your team's productivity. Calculate the exact dollar cost — then fix it.
        </p>
        <p className="text-base text-[#c9d1d9] mb-10 max-w-xl mx-auto">
          Connect your Slack workspace and get a full breakdown: threads per engineer, context-switch tax, and a monthly cost report your CFO will actually read.
        </p>
        <a
          href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#"}
          className="inline-block bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-semibold px-8 py-4 rounded-lg text-lg transition-colors"
        >
          Start Calculating — $19/mo
        </a>
        <p className="mt-4 text-sm text-[#8b949e]">Cancel anytime. No credit card required for free trial.</p>

        {/* Stats */}
        <div className="mt-16 grid grid-cols-3 gap-6 border border-[#30363d] rounded-xl bg-[#161b22] p-6">
          <div>
            <div className="text-3xl font-bold text-[#58a6ff]">23 min</div>
            <div className="text-sm text-[#8b949e] mt-1">avg recovery time per context switch</div>
          </div>
          <div>
            <div className="text-3xl font-bold text-[#58a6ff]">4.1x</div>
            <div className="text-sm text-[#8b949e] mt-1">more threads than decisions made</div>
          </div>
          <div>
            <div className="text-3xl font-bold text-[#58a6ff]">$47k</div>
            <div className="text-sm text-[#8b949e] mt-1">avg annual cost per 10-person team</div>
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section className="max-w-md mx-auto px-6 pb-20">
        <h2 className="text-2xl font-bold text-white text-center mb-8">Simple Pricing</h2>
        <div className="border border-[#58a6ff] rounded-xl bg-[#161b22] p-8 text-center">
          <div className="text-sm text-[#58a6ff] font-semibold uppercase tracking-wide mb-2">Pro</div>
          <div className="text-5xl font-bold text-white mb-1">$19</div>
          <div className="text-[#8b949e] mb-6">/month per workspace</div>
          <ul className="text-left space-y-3 mb-8">
            {[
              "Full Slack workspace analysis",
              "Thread chaos cost dashboard",
              "Per-engineer productivity report",
              "Monthly PDF report for leadership",
              "Context-switch heatmaps",
              "Slack OAuth — read-only, no message content"
            ].map((f) => (
              <li key={f} className="flex items-start gap-3">
                <span className="text-[#58a6ff] mt-0.5">✓</span>
                <span className="text-[#c9d1d9]">{f}</span>
              </li>
            ))}
          </ul>
          <a
            href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#"}
            className="block w-full bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-semibold py-3 rounded-lg transition-colors"
          >
            Get Started
          </a>
        </div>
      </section>

      {/* FAQ */}
      <section className="max-w-2xl mx-auto px-6 pb-24">
        <h2 className="text-2xl font-bold text-white text-center mb-8">FAQ</h2>
        <div className="space-y-6">
          <div className="border border-[#30363d] rounded-lg bg-[#161b22] p-6">
            <h3 className="font-semibold text-white mb-2">Does this read our private messages?</h3>
            <p className="text-[#8b949e]">No. We use Slack's read-only OAuth scopes and only analyze thread metadata — timestamps, reply counts, participant counts, and channel structure. Message content is never accessed or stored.</p>
          </div>
          <div className="border border-[#30363d] rounded-lg bg-[#161b22] p-6">
            <h3 className="font-semibold text-white mb-2">How is the dollar cost calculated?</h3>
            <p className="text-[#8b949e]">We combine your team size, average engineer salary (configurable), thread volume, and context-switch research (Gloria Mark, UC Irvine) to estimate time lost. You can adjust salary assumptions to match your team.</p>
          </div>
          <div className="border border-[#30363d] rounded-lg bg-[#161b22] p-6">
            <h3 className="font-semibold text-white mb-2">How long does the first analysis take?</h3>
            <p className="text-[#8b949e]">Initial analysis runs as a background job and typically completes in 5–15 minutes depending on workspace size. You'll get an email when your first report is ready.</p>
          </div>
        </div>
      </section>

      <footer className="border-t border-[#30363d] py-8 text-center text-sm text-[#8b949e]">
        © {new Date().getFullYear()} Slack Thread Tax Calculator. Not affiliated with Slack Technologies.
      </footer>
    </main>
  )
}
