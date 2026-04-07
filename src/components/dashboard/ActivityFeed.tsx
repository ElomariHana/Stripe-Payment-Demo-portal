'use client';
import { activityFeed } from '@/lib/data';
import { ArrowDownLeft, ArrowUpRight, AlertTriangle, RefreshCcw, TrendingUp } from 'lucide-react';

const icons: Record<string, React.ReactNode> = {
  payment:      <ArrowDownLeft className="w-3.5 h-3.5 text-emerald-400" />,
  subscription: <TrendingUp    className="w-3.5 h-3.5 text-brand-400"   />,
  failed:       <AlertTriangle className="w-3.5 h-3.5 text-red-400"     />,
  refund:       <RefreshCcw    className="w-3.5 h-3.5 text-amber-400"   />,
};

const bgColors: Record<string, string> = {
  payment:      'bg-emerald-500/10 border-emerald-500/20',
  subscription: 'bg-brand-500/10  border-brand-500/20',
  failed:       'bg-red-500/10    border-red-500/20',
  refund:       'bg-amber-500/10  border-amber-500/20',
};

const amountColors: Record<string, string> = {
  payment:      'text-emerald-400',
  subscription: 'text-emerald-400',
  failed:       'text-red-400',
  refund:       'text-amber-400',
};

export function ActivityFeed() {
  return (
    <div
      className="card p-5 opacity-0 animate-slide-up delay-400"
      style={{ animationFillMode: 'forwards' }}
    >
      <h2 className="section-title mb-1">Live Activity</h2>
      <p className="text-xs text-white/30 mb-5">Real-time payment events</p>

      <div className="space-y-3">
        {activityFeed.map((item) => (
          <div
            key={item.id}
            className="flex items-start gap-3 p-3 rounded-xl hover:bg-white/[0.02] transition-colors"
          >
            <div className={`w-7 h-7 rounded-lg border flex items-center justify-center shrink-0 ${bgColors[item.type]}`}>
              {icons[item.type]}
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm text-white/70 leading-tight">{item.message}</p>
              <p className="text-xs text-white/25 mt-0.5">{item.time}</p>
            </div>
            <span className={`text-xs font-num font-semibold shrink-0 ${amountColors[item.type]}`}>
              {item.amount}
            </span>
          </div>
        ))}
      </div>

      <div className="mt-4 pt-3 border-t border-white/[0.06]">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
          <span className="text-xs text-white/30">Live updates enabled</span>
        </div>
      </div>
    </div>
  );
}
