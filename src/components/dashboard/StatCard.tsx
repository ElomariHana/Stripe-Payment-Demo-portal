'use client';
import { TrendingUp, TrendingDown } from 'lucide-react';
import { cn, formatCurrency, formatNumber } from '@/lib/utils';

interface StatCardProps {
  title: string;
  value: number;
  change: number;
  period: string;
  format?: 'currency' | 'number' | 'currency-small';
  sparkline?: number[];
  icon: React.ReactNode;
  accentColor?: string;
  delay?: number;
}

function Sparkline({ data, color }: { data: number[]; color: string }) {
  if (!data?.length) return null;
  const min = Math.min(...data);
  const max = Math.max(...data);
  const range = max - min || 1;
  const W = 80, H = 32;
  const pts = data
    .map((v, i) => `${(i / (data.length - 1)) * W},${H - ((v - min) / range) * (H - 4)}`)
    .join(' ');
  return (
    <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} fill="none">
      <polyline
        points={pts}
        stroke={color}
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />
      <polyline
        points={`0,${H} ${pts} ${W},${H}`}
        fill={color}
        opacity="0.1"
        stroke="none"
      />
    </svg>
  );
}

export function StatCard({
  title, value, change, period, format = 'currency', sparkline, icon, accentColor = '#6272f0', delay = 0,
}: StatCardProps) {
  const isPositive = change >= 0;
  const formattedValue =
    format === 'currency' ? formatCurrency(value) :
    format === 'currency-small' ? `$${value.toFixed(2)}` :
    formatNumber(value);

  return (
    <div
      className="card p-5 flex flex-col gap-3 hover:border-white/10 transition-all duration-300 hover:-translate-y-0.5 opacity-0 animate-slide-up"
      style={{ animationDelay: `${delay}ms`, animationFillMode: 'forwards' }}
    >
      <div className="flex items-start justify-between">
        <div>
          <p className="text-xs font-medium text-white/40 uppercase tracking-wider">{title}</p>
          <p className="font-num font-bold text-2xl text-white mt-1 tracking-tight">{formattedValue}</p>
        </div>
        <div
          className="w-10 h-10 rounded-xl flex items-center justify-center"
          style={{ background: `${accentColor}15`, border: `1px solid ${accentColor}25` }}
        >
          <span style={{ color: accentColor }}>{icon}</span>
        </div>
      </div>

      <div className="flex items-center justify-between">
        <div className="flex items-center gap-1.5">
          <span
            className={cn(
              'inline-flex items-center gap-0.5 text-xs font-semibold px-1.5 py-0.5 rounded-md',
              isPositive ? 'bg-emerald-500/10 text-emerald-400' : 'bg-red-500/10 text-red-400',
            )}
          >
            {isPositive ? (
              <TrendingUp className="w-3 h-3" />
            ) : (
              <TrendingDown className="w-3 h-3" />
            )}
            {Math.abs(change)}%
          </span>
          <span className="text-xs text-white/25">{period}</span>
        </div>

        {sparkline && <Sparkline data={sparkline} color={accentColor} />}
      </div>
    </div>
  );
}
