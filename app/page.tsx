export default function Home() {
  return (
    <main className="min-h-screen bg-[#0d1117] text-[#c9d1d9]">
      {/* Hero */}
      <section className="max-w-4xl mx-auto px-6 pt-24 pb-20 text-center">
        <span className="inline-block bg-[#161b22] border border-[#30363d] text-[#58a6ff] text-xs font-semibold px-3 py-1 rounded-full mb-6 uppercase tracking-widest">
          API Security
        </span>
        <h1 className="text-4xl md:text-6xl font-extrabold text-white leading-tight mb-6">
          Security Score for Your{" "}
          <span className="text-[#58a6ff]">API Key Practices</span>
        </h1>
        <p className="text-lg md:text-xl text-[#8b949e] max-w-2xl mx-auto mb-10">
          Upload your codebase or connect your repo. We scan for exposed keys, insecure storage, and risky patterns — then deliver a prioritized scorecard with fixes.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a
            href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#"}
            className="bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold px-8 py-4 rounded-lg text-lg transition-colors"
          >
            Get Your Scorecard — $25/mo
          </a>
          <a
            href="#how-it-works"
            className="border border-[#30363d] hover:border-[#58a6ff] text-[#c9d1d9] font-semibold px-8 py-4 rounded-lg text-lg transition-colors"
          >
            See How It Works
          </a>
        </div>
        <div className="mt-14 grid grid-cols-3 gap-6 max-w-lg mx-auto">
          {[{v:"98%",l:"Detection Rate"},{v:"<2min",l:"Scan Time"},{v:"500+",l:"Rules Checked"}].map(({v,l})=>(
            <div key={l} className="bg-[#161b22] border border-[#30363d] rounded-xl p-4">
              <div className="text-2xl font-extrabold text-[#58a6ff]">{v}</div>
              <div className="text-xs text-[#8b949e] mt-1">{l}</div>
            </div>
          ))}
        </div>
      </section>

      {/* How It Works */}
      <section id="how-it-works" className="max-w-4xl mx-auto px-6 py-16">
        <h2 className="text-2xl font-bold text-white text-center mb-10">How It Works</h2>
        <div className="grid md:grid-cols-3 gap-6">
          {[
            {n:"01",t:"Upload or Connect",d:"Drop your files or link a GitHub repo. We support .env, config files, IaC, and source code."},
            {n:"02",t:"Automated Scan",d:"Our engine checks 500+ patterns: hardcoded keys, weak rotation policies, missing vault usage, and more."},
            {n:"03",t:"Scorecard & Fixes",d:"Receive a letter-grade scorecard with severity-ranked findings and copy-paste remediation steps."},
          ].map(({n,t,d})=>(
            <div key={n} className="bg-[#161b22] border border-[#30363d] rounded-xl p-6">
              <div className="text-[#58a6ff] font-mono text-sm font-bold mb-3">{n}</div>
              <h3 className="text-white font-semibold text-lg mb-2">{t}</h3>
              <p className="text-[#8b949e] text-sm leading-relaxed">{d}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="max-w-md mx-auto px-6 py-16">
        <h2 className="text-2xl font-bold text-white text-center mb-10">Simple Pricing</h2>
        <div className="bg-[#161b22] border-2 border-[#58a6ff] rounded-2xl p-8 text-center">
          <div className="text-[#58a6ff] font-semibold text-sm uppercase tracking-widest mb-2">Pro Plan</div>
          <div className="text-5xl font-extrabold text-white mb-1">$25<span className="text-xl font-normal text-[#8b949e]">/mo</span></div>
          <p className="text-[#8b949e] text-sm mb-8">Everything you need to keep API keys secure</p>
          <ul className="text-left space-y-3 mb-8">
            {["Unlimited scans","500+ detection rules","Severity-ranked scorecard","Remediation playbooks","CI/CD integration","Priority support"].map(f=>(
              <li key={f} className="flex items-center gap-3 text-sm">
                <span className="text-[#58a6ff] font-bold">✓</span>
                <span className="text-[#c9d1d9]">{f}</span>
              </li>
            ))}
          </ul>
          <a
            href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#"}
            className="block w-full bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold py-4 rounded-lg text-lg transition-colors"
          >
            Start Securing Now
          </a>
        </div>
      </section>

      {/* FAQ */}
      <section className="max-w-2xl mx-auto px-6 py-16">
        <h2 className="text-2xl font-bold text-white text-center mb-10">FAQ</h2>
        <div className="space-y-6">
          {[
            {q:"What file types do you support?",a:"We support JavaScript, TypeScript, Python, Go, Ruby, Java, .env files, Terraform, Kubernetes YAML, Docker Compose, and more. If it can contain an API key, we scan it."},
            {q:"Is my code kept private?",a:"Yes. Uploaded files are scanned in an isolated environment, never stored permanently, and never used for training. Your code stays yours."},
            {q:"Can I integrate this into my CI/CD pipeline?",a:"Absolutely. Pro subscribers get a CLI tool and GitHub Action that blocks PRs introducing new key vulnerabilities before they reach production."},
          ].map(({q,a})=>(
            <div key={q} className="bg-[#161b22] border border-[#30363d] rounded-xl p-6">
              <h3 className="text-white font-semibold mb-2">{q}</h3>
              <p className="text-[#8b949e] text-sm leading-relaxed">{a}</p>
            </div>
          ))}
        </div>
      </section>

      <footer className="border-t border-[#21262d] text-center py-8 text-[#8b949e] text-sm">
        © {new Date().getFullYear()} API Key Security Scorecard. Built for DevOps &amp; Security teams.
      </footer>
    </main>
  )
}
