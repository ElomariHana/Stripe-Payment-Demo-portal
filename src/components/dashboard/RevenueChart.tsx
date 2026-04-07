'use client';
import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer, Legend,
} from 'recharts';
import { revenueChartData } from '@/lib/data';
import { formatCurrency } from '@/lib/utils';
import { useState } from 'react';

const periods = ['7D', '1M', '3M', '6M', '1Y'];

function CustomTooltip({ active, payload, label }: any) {
  if (!active || !payload?.length) return null;
  return (
    <div className="bg-[#1a2340] border border-white/10 rounded-xl p-3 shadow-xl text-sm">
      <p className="text-white/50 text-xs mb-2 font-medium">{label}</p>
      {payload.map((p: any) => (
        <div key={p.dataKey} className="flex items-center gap-2 mb-1">
          <span className="w-2 h-2 rounded-full" style={{ background: p.color }} />
          <span className="text-white/60 capitalize text-xs">{p.dataKey}</span>
          <span className="ml-auto text-white font-num font-semibold text-xs">
            {p.dataKey === 'subscriptions' ? p.value.toLocaleString() : formatCurrency(p.value)}
          </span>
        </div>
      ))}
    </div>
  );
}

export function RevenueChart() {
  const [activePeriod, setActivePeriod] = useState('1M');
  const [activeLines, setActiveLines] = useState({ revenue: true, subscriptions: false, refunds: false });

  const toggleLine = (key: keyof typeof activeLines) =>
    setActiveLines(s => ({ ...s, [key]: !s[key] }));

  return (
    <div className="card p-6 col-span-2 opacity-0 animate-slide-up delay-300" style={{ animationFillMode: 'forwards' }}>
      <div className="flex items-center justify-between mb-6 flex-wrap gap-3">
        <div>
          <h2 className="section-title">Revenue Overview</h2>
          <p className="text-xs text-white/30 mt-0.5">Monthly performance breakdown</p>
        </div>

        <div className="flex items-center gap-2">
          {/* Line toggles */}
          <div className="hidden sm:flex items-center gap-1 mr-2">
            {(['revenue', 'subscriptions', 'refunds'] as const).map((key) => {
              const colors = { revenue: '#6272f0', subscriptions: '#22d3a5', refunds: '#f59e0b' };
              return (
                <button
                  key={key}
                  onClick={() => toggleLine(key)}
                  className={`flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-medium transition-all ${
                    activeLines[key] ? 'bg-white/10 text-white' : 'text-white/30 hover:text-white/60'
                  }`}
                >
                  <span className="w-2 h-2 rounded-full" style={{ background: colors[key], opacity: activeLines[key] ? 1 : 0.3 }} />
                  {key.charAt(0).toUpperCase() + key.slice(1)}
                </button>
              );
            })}
          </div>

          {/* Period tabs */}
          <div className="flex items-center bg-white/5 rounded-xl p-1 border border-white/[0.06]">
            {periods.map((p) => (
              <button
                key={p}
                onClick={() => setActivePeriod(p)}
                className={`px-3 py-1 rounded-lg text-xs font-medium transition-all ${
                  activePeriod === p
                    ? 'bg-brand-600 text-white shadow-glow'
                    : 'text-white/40 hover:text-white/70'
                }`}
              >
                {p}
              </button>
            ))}
          </div>
        </div>
      </div>

      <ResponsiveContainer width="100%" height={240}>
        <AreaChart data={revenueChartData} margin={{ top: 5, right: 5, left: 0, bottom: 0 }}>
          <defs>
            <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%"  stopColor="#6272f0" stopOpacity={0.25} />
              <stop offset="95%" stopColor="#6272f0" stopOpacity={0}    />
            </linearGradient>
            <linearGradient id="colorSubs" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%"  stopColor="#22d3a5" stopOpacity={0.2}  />
              <stop offset="95%" stopColor="#22d3a5" stopOpacity={0}    />
            </linearGradient>
            <linearGradient id="colorRefunds" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%"  stopColor="#f59e0b" stopOpacity={0.2}  />
              <stop offset="95%" stopColor="#f59e0b" stopOpacity={0}    />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" vertical={false} />
          <XAxis
            dataKey="month"
            tick={{ fill: 'rgba(255,255,255,0.3)', fontSize: 11 }}
            axisLine={false}
            tickLine={false}
          />
          <YAxis
            tick={{ fill: 'rgba(255,255,255,0.3)', fontSize: 11 }}
            axisLine={false}
            tickLine={false}
            width={55}
            tickFormatter={(v) => `$${(v / 1000).toFixed(0)}k`}
          />
          <Tooltip content={<CustomTooltip />} cursor={{ stroke: 'rgba(255,255,255,0.08)', strokeWidth: 1 }} />
          {activeLines.revenue && (
            <Area type="monotone" dataKey="revenue" stroke="#6272f0" strokeWidth={2} fill="url(#colorRevenue)" dot={false} activeDot={{ r: 4, fill: '#6272f0', stroke: '#0a0f1e', strokeWidth: 2 }} />
          )}
          {activeLines.subscriptions && (
            <Area type="monotone" dataKey="subscriptions" stroke="#22d3a5" strokeWidth={2} fill="url(#colorSubs)" dot={false} activeDot={{ r: 4, fill: '#22d3a5', stroke: '#0a0f1e', strokeWidth: 2 }} />
          )}
          {activeLines.refunds && (
            <Area type="monotone" dataKey="refunds" stroke="#f59e0b" strokeWidth={2} fill="url(#colorRefunds)" dot={false} activeDot={{ r: 4, fill: '#f59e0b', stroke: '#0a0f1e', strokeWidth: 2 }} />
          )}
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}
