'use client';
import { useState } from 'react';
import { Check, Zap, Crown, Rocket, Infinity as InfinityIcon, CreditCard, ExternalLink, Plus, Trash2, Shield } from 'lucide-react';
import { plans, paymentMethods, invoices, currentUser } from '@/lib/data';
import { formatCurrency, formatDate } from '@/lib/utils';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';

const planIcons: Record<string, React.ReactNode> = {
  starter:  <Zap      className="w-5 h-5" />,
  pro:      <Rocket   className="w-5 h-5" />,
  business: <Crown    className="w-5 h-5" />,
  lifetime: <InfinityIcon className="w-5 h-5" />,
};

const planGradients: Record<string, string> = {
  starter:  'from-emerald-600 to-emerald-400',
  pro:      'from-brand-600  to-brand-400',
  business: 'from-purple-600 to-purple-400',
  lifetime: 'from-amber-600  to-amber-400',
};

const cardBrandIcons: Record<string, string> = { visa: '💳', mastercard: '💳' };

export default function BillingPage() {
  const [billingCycle, setBillingCycle] = useState<'monthly' | 'annual'>('monthly');
  const [loadingPlan, setLoadingPlan] = useState<string | null>(null);
  const [selectedMethod, setSelectedMethod] = useState<'stripe' | 'paypal'>('stripe');

  const handleSubscribe = async (planId: string) => {
    setLoadingPlan(planId);
    await new Promise((r) => setTimeout(r, 1500));
    setLoadingPlan(null);
    alert(`Successfully subscribed to ${planId} plan!`);
  };

  return (
    <div className="space-y-6 animate-fade-in max-w-6xl">
      {/* Current plan banner */}
      <div className="card p-6 bg-gradient-to-r from-brand-950/80 to-brand-900/40 border-brand-500/20 flex items-center gap-4 flex-wrap">
        <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-brand-500 to-brand-700 flex items-center justify-center shadow-glow">
          <Rocket className="w-6 h-6 text-white" />
        </div>
        <div>
          <p className="text-xs text-brand-400 font-semibold uppercase tracking-wider">Current Plan</p>
          <h2 className="font-display font-bold text-xl text-white">{currentUser.plan} Plan</h2>
          <p className="text-sm text-white/40 mt-0.5">Next billing on May 4, 2025 · $79.00</p>
        </div>
        <div className="ml-auto flex items-center gap-3">
          <Badge variant="success" dot>Active</Badge>
          <Button variant="secondary" size="sm">Manage Plan</Button>
        </div>
      </div>

      {/* Billing toggle */}
      <div>
        <div className="flex items-center gap-4 mb-5">
          <h2 className="section-title">Choose a Plan</h2>
          <div className="flex items-center bg-white/5 rounded-xl p-1 border border-white/[0.06] ml-auto">
            <button
              onClick={() => setBillingCycle('monthly')}
              className={`px-4 py-1.5 rounded-lg text-sm font-medium transition-all ${
                billingCycle === 'monthly' ? 'bg-brand-600 text-white' : 'text-white/40 hover:text-white/60'
              }`}
            >
              Monthly
            </button>
            <button
              onClick={() => setBillingCycle('annual')}
              className={`px-4 py-1.5 rounded-lg text-sm font-medium transition-all flex items-center gap-2 ${
                billingCycle === 'annual' ? 'bg-brand-600 text-white' : 'text-white/40 hover:text-white/60'
              }`}
            >
              Annual
              <span className="text-[10px] bg-emerald-500/20 text-emerald-400 px-1.5 py-0.5 rounded-md font-semibold">
                −20%
              </span>
            </button>
          </div>
        </div>

        {/* Plans grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
          {plans.map((plan) => {
            const isCurrent   = plan.name.toLowerCase() === currentUser.plan.toLowerCase();
            const isLifetime  = plan.id === 'lifetime';
            const displayPrice = isLifetime
              ? plan.lifetimePrice!
              : billingCycle === 'monthly'
                ? plan.monthlyPrice!
                : plan.annualPrice!;

            return (
              <div
                key={plan.id}
                className={`relative card p-5 flex flex-col transition-all duration-300 hover:-translate-y-1 ${
                  plan.highlight
                    ? 'border-brand-500/40 bg-gradient-to-b from-brand-950/60 to-transparent shadow-glow'
                    : 'hover:border-white/10'
                }`}
              >
                {plan.badge && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                    <span className={`text-[11px] font-bold px-3 py-1 rounded-full ${
                      plan.highlight
                        ? 'bg-brand-500 text-white'
                        : 'bg-amber-500 text-white'
                    }`}>
                      {plan.badge}
                    </span>
                  </div>
                )}

                {/* Plan header */}
                <div className="mb-4 pt-1">
                  <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${planGradients[plan.id]} flex items-center justify-center text-white mb-3`}>
                    {planIcons[plan.id]}
                  </div>
                  <h3 className="font-display font-bold text-lg text-white">{plan.name}</h3>
                  <p className="text-xs text-white/40 mt-0.5">{plan.description}</p>
                </div>

                {/* Price */}
                <div className="mb-5">
                  <div className="flex items-end gap-1">
                    <span className="font-num font-bold text-3xl text-white">${displayPrice}</span>
                    {!isLifetime && (
                      <span className="text-white/30 text-sm mb-1">
                        /{billingCycle === 'monthly' ? 'mo' : 'yr'}
                      </span>
                    )}
                    {isLifetime && (
                      <span className="text-white/30 text-sm mb-1">one-time</span>
                    )}
                  </div>
                  {!isLifetime && billingCycle === 'annual' && (
                    <p className="text-xs text-emerald-400 mt-0.5">
                      Save ${(plan.monthlyPrice! * 12 - plan.annualPrice!).toFixed(0)}/year
                    </p>
                  )}
                </div>

                {/* Features */}
                <ul className="space-y-2 mb-6 flex-1">
                  {plan.features.map((f) => (
                    <li key={f} className="flex items-start gap-2 text-sm text-white/60">
                      <Check className="w-3.5 h-3.5 text-emerald-400 mt-0.5 shrink-0" />
                      {f}
                    </li>
                  ))}
                </ul>

                {/* CTA */}
                {isCurrent ? (
                  <button className="w-full py-2.5 rounded-xl text-sm font-medium bg-white/5 text-white/40 border border-white/10 cursor-default">
                    Current Plan
                  </button>
                ) : isLifetime ? (
                  <Button
                    className="w-full"
                    variant="primary"
                    loading={loadingPlan === plan.id}
                    onClick={() => handleSubscribe(plan.id)}
                  >
                    Buy Lifetime — ${plan.lifetimePrice}
                  </Button>
                ) : (
                  <Button
                    className="w-full"
                    variant={plan.highlight ? 'primary' : 'secondary'}
                    loading={loadingPlan === plan.id}
                    onClick={() => handleSubscribe(plan.id)}
                  >
                    Subscribe
                  </Button>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Payment methods + invoices */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        {/* Payment Methods */}
        <div className="card p-6">
          <div className="flex items-center justify-between mb-5">
            <h2 className="section-title">Payment Methods</h2>
            <Button variant="ghost" size="sm" icon={<Plus className="w-3.5 h-3.5" />}>
              Add New
            </Button>
          </div>

          {/* Method selector */}
          <div className="flex gap-3 mb-5">
            {(['stripe', 'paypal'] as const).map((m) => (
              <button
                key={m}
                onClick={() => setSelectedMethod(m)}
                className={`flex-1 flex items-center justify-center gap-2 py-3 rounded-xl border text-sm font-medium transition-all ${
                  selectedMethod === m
                    ? 'bg-brand-500/10 border-brand-500/30 text-brand-400'
                    : 'bg-white/[0.02] border-white/10 text-white/40 hover:border-white/20'
                }`}
              >
                {m === 'stripe' ? (
                  <>⚡ <span>Stripe</span></>
                ) : (
                  <>🅿️ <span>PayPal</span></>
                )}
              </button>
            ))}
          </div>

          {selectedMethod === 'stripe' ? (
            <div className="space-y-3">
              {paymentMethods.map((pm) => (
                <div
                  key={pm.id}
                  className="flex items-center gap-3 p-3.5 rounded-xl bg-white/[0.02] border border-white/[0.06] hover:border-white/10 transition-all"
                >
                  <div className="w-10 h-7 rounded bg-gradient-to-br from-white/10 to-white/5 border border-white/10 flex items-center justify-center text-lg">
                    {cardBrandIcons[pm.type]}
                  </div>
                  <div className="flex-1">
                    <p className="text-sm font-medium text-white capitalize">
                      {pm.type} ···· {pm.last4}
                    </p>
                    <p className="text-xs text-white/30">Expires {pm.expiry}</p>
                  </div>
                  {pm.isDefault && (
                    <Badge variant="blue">Default</Badge>
                  )}
                  <button className="text-white/20 hover:text-red-400 transition-colors ml-1">
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))}
              <button className="w-full flex items-center justify-center gap-2 py-3 rounded-xl border border-dashed border-white/10 text-white/30 hover:text-white/60 hover:border-white/20 text-sm transition-all">
                <CreditCard className="w-4 h-4" /> Add card
              </button>
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center py-8 text-center">
              <div className="w-16 h-16 rounded-2xl bg-blue-500/10 border border-blue-500/20 flex items-center justify-center text-3xl mb-3">
                🅿️
              </div>
              <p className="text-white font-medium mb-1">Connect PayPal</p>
              <p className="text-sm text-white/40 mb-4">Link your PayPal account for easy payments</p>
              <Button variant="secondary" size="sm" icon={<ExternalLink className="w-3.5 h-3.5" />}>
                Connect PayPal Account
              </Button>
            </div>
          )}

          <div className="mt-5 flex items-center gap-2 text-xs text-white/25">
            <Shield className="w-3.5 h-3.5" />
            Secured with 256-bit SSL encryption
          </div>
        </div>

        {/* Invoices */}
        <div className="card p-6">
          <div className="flex items-center justify-between mb-5">
            <h2 className="section-title">Invoice History</h2>
            <Button variant="ghost" size="sm">View all</Button>
          </div>

          <div className="space-y-2">
            {invoices.map((inv) => (
              <div
                key={inv.id}
                className="flex items-center gap-3 p-3.5 rounded-xl bg-white/[0.02] hover:bg-white/[0.04] border border-white/[0.04] hover:border-white/[0.08] transition-all group"
              >
                <div className="w-8 h-8 rounded-lg bg-brand-500/10 border border-brand-500/15 flex items-center justify-center">
                  <ExternalLink className="w-3.5 h-3.5 text-brand-400" />
                </div>
                <div className="flex-1">
                  <p className="text-sm font-medium text-white">{inv.period}</p>
                  <p className="text-xs text-white/30 font-num">{formatDate(inv.date)}</p>
                </div>
                <Badge variant="success">{inv.status}</Badge>
                <span className="font-num font-semibold text-sm text-white ml-2">
                  {formatCurrency(inv.amount)}
                </span>
                <button className="opacity-0 group-hover:opacity-100 text-white/30 hover:text-white/60 transition-all ml-1">
                  <ExternalLink className="w-3.5 h-3.5" />
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
