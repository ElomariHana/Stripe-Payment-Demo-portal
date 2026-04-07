import Link from 'next/link';
import { ArrowRight, Zap, Check, Shield, BarChart2, CreditCard, TrendingUp, Globe } from 'lucide-react';

const features = [
  { icon: <BarChart2 className="w-5 h-5" />, title: 'Real-time Analytics', desc: 'Track revenue, MRR, and churn with live dashboards.' },
  { icon: <Shield    className="w-5 h-5" />, title: 'Fraud Protection',    desc: 'AI-powered risk scoring on every transaction.' },
  { icon: <CreditCard className="w-5 h-5" />, title: 'Smart Billing',     desc: 'Subscriptions, one-time payments, lifetime deals.' },
  { icon: <TrendingUp className="w-5 h-5" />, title: 'Growth Insights',   desc: 'Understand what drives your best customers.' },
  { icon: <Globe      className="w-5 h-5" />, title: 'Global Payments',   desc: 'Accept payments from 135+ countries in 30 currencies.' },
  { icon: <Zap        className="w-5 h-5" />, title: 'Instant Webhooks',  desc: 'Event-driven integrations that never miss a beat.' },
];

const testimonials = [
  { name: 'Sarah K.',  role: 'CTO at Nomad',      quote: 'PayFlow cut our billing engineering work by 80%. Incredible product.',        avatar: 'S' },
  { name: 'James L.',  role: 'Founder at Launchpad', quote: 'The analytics alone are worth it. We finally understand our revenue.',     avatar: 'J' },
  { name: 'Priya R.',  role: 'CEO at Bright Labs', quote: 'Switched from Stripe\'s dashboard and never looked back. Night and day.',   avatar: 'P' },
];

export default function LandingPage() {
  return (
    <div className="min-h-screen mesh-bg text-white overflow-hidden">
      {/* Nav */}
      <nav className="flex items-center justify-between px-8 py-5 max-w-7xl mx-auto">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-brand-500 to-brand-700 flex items-center justify-center shadow-glow">
            <Zap className="w-4 h-4 text-white" fill="currentColor" />
          </div>
          <span className="font-display font-bold text-lg tracking-tight">PayFlow</span>
        </div>
        <div className="hidden md:flex items-center gap-6 text-sm text-white/50">
          {['Features', 'Pricing', 'Docs', 'Blog'].map((item) => (
            <a key={item} href="#" className="hover:text-white transition-colors">{item}</a>
          ))}
        </div>
        <div className="flex items-center gap-3">
          <Link href="/login" className="text-sm text-white/60 hover:text-white transition-colors px-4 py-2">
            Log in
          </Link>
          <Link
            href="/signup"
            className="text-sm font-medium bg-brand-600 hover:bg-brand-500 text-white px-4 py-2 rounded-xl transition-all hover:shadow-glow"
          >
            Start free
          </Link>
        </div>
      </nav>

      {/* Hero */}
      <section className="relative max-w-7xl mx-auto px-8 pt-20 pb-28 text-center">
        {/* Glow orbs */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[700px] h-[400px] rounded-full opacity-20 blur-[120px] bg-brand-600 pointer-events-none" />
        <div className="absolute top-32 right-10 w-64 h-64 rounded-full opacity-10 blur-[80px] bg-emerald-400 pointer-events-none" />

        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-brand-500/10 border border-brand-500/25 text-brand-400 text-sm mb-8 animate-fade-in">
          <span className="w-1.5 h-1.5 rounded-full bg-brand-400 animate-pulse" />
          Now in public beta — free to get started
        </div>

        <h1 className="font-display font-extrabold text-5xl sm:text-6xl md:text-7xl leading-[1.05] tracking-tight max-w-4xl mx-auto animate-slide-up" style={{ animationFillMode: 'forwards' }}>
          The payment dashboard{' '}
          <span className="gradient-text">your business deserves</span>
        </h1>

        <p className="mt-6 text-lg text-white/50 max-w-xl mx-auto animate-slide-up delay-100" style={{ animationFillMode: 'forwards' }}>
          Unified subscriptions, real-time analytics, and smart billing — all in one place. Stop stitching tools together.
        </p>

        <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4 animate-slide-up delay-200" style={{ animationFillMode: 'forwards' }}>
          <Link
            href="/dashboard"
            className="flex items-center gap-2 bg-brand-600 hover:bg-brand-500 text-white font-semibold px-7 py-3.5 rounded-xl transition-all hover:shadow-glow-lg group"
          >
            Go to Dashboard
            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
          </Link>
          <Link
            href="/signup"
            className="flex items-center gap-2 bg-white/5 hover:bg-white/10 border border-white/10 text-white font-medium px-7 py-3.5 rounded-xl transition-all"
          >
            Start for free
          </Link>
        </div>

        {/* Social proof */}
        <p className="mt-8 text-xs text-white/25 animate-fade-in delay-400" style={{ animationFillMode: 'forwards' }}>
          Trusted by 5,000+ founders & SaaS businesses
        </p>
      </section>

      {/* Features */}
      <section className="max-w-7xl mx-auto px-8 pb-24">
        <div className="text-center mb-14">
          <h2 className="font-display font-bold text-3xl sm:text-4xl text-white">Everything you need to ship faster</h2>
          <p className="mt-3 text-white/40 text-base max-w-xl mx-auto">
            Built for indie hackers, startups, and scale-ups. No configuration hell.
          </p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {features.map((f, i) => (
            <div
              key={f.title}
              className="card p-6 card-hover opacity-0 animate-slide-up"
              style={{ animationDelay: `${i * 80}ms`, animationFillMode: 'forwards' }}
            >
              <div className="w-10 h-10 rounded-xl bg-brand-500/10 border border-brand-500/20 flex items-center justify-center text-brand-400 mb-4">
                {f.icon}
              </div>
              <h3 className="font-display font-semibold text-base text-white mb-2">{f.title}</h3>
              <p className="text-sm text-white/40 leading-relaxed">{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Social proof */}
      <section className="max-w-7xl mx-auto px-8 pb-24">
        <h2 className="font-display font-bold text-3xl text-center mb-12 text-white">Loved by builders</h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {testimonials.map((t) => (
            <div key={t.name} className="card p-6 card-hover">
              <p className="text-sm text-white/60 leading-relaxed mb-5">"{t.quote}"</p>
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-full bg-gradient-to-br from-brand-500 to-brand-700 flex items-center justify-center font-display font-bold text-white text-sm">
                  {t.avatar}
                </div>
                <div>
                  <p className="text-sm font-medium text-white">{t.name}</p>
                  <p className="text-xs text-white/35">{t.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="max-w-3xl mx-auto px-8 pb-28 text-center">
        <div className="card p-12 bg-gradient-to-br from-brand-950/80 to-transparent border-brand-500/20 glow-accent">
          <h2 className="font-display font-extrabold text-4xl text-white mb-4">
            Ready to take control?
          </h2>
          <p className="text-white/50 mb-8 max-w-md mx-auto">
            Join thousands of businesses managing their payments with PayFlow. Free plan available.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href="/signup"
              className="flex items-center gap-2 bg-brand-600 hover:bg-brand-500 text-white font-semibold px-8 py-3.5 rounded-xl transition-all hover:shadow-glow-lg group"
            >
              Get started free
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
          <div className="flex items-center justify-center gap-5 mt-8 text-xs text-white/30">
            {['No credit card required', 'Free forever plan', 'Cancel anytime'].map((t) => (
              <span key={t} className="flex items-center gap-1.5">
                <Check className="w-3.5 h-3.5 text-emerald-400" /> {t}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/[0.05] py-8 px-8 max-w-7xl mx-auto flex items-center justify-between flex-wrap gap-4">
        <div className="flex items-center gap-2">
          <Zap className="w-4 h-4 text-brand-400" />
          <span className="font-display font-bold text-sm text-white/60">PayFlow</span>
        </div>
        <p className="text-xs text-white/25">© 2025 PayFlow. All rights reserved.</p>
        <div className="flex gap-5 text-xs text-white/30">
          {['Privacy', 'Terms', 'Status'].map((l) => (
            <a key={l} href="#" className="hover:text-white/60 transition-colors">{l}</a>
          ))}
        </div>
      </footer>
    </div>
  );
}
