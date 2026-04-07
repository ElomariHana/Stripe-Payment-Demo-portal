'use client';
import { useState } from 'react';
import { Search, RefreshCcw, XCircle, MoreHorizontal, TrendingUp, Users, DollarSign } from 'lucide-react';
import { subscriptions } from '@/lib/data';
import { formatCurrency } from '@/lib/utils';
import { Badge, statusToBadge } from '@/components/ui/Badge';
import { Avatar } from '@/components/ui/Avatar';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';

const planColors: Record<string, string> = {
  Enterprise: 'text-purple-400 bg-purple-500/10 border-purple-500/20',
  Business:   'text-blue-400   bg-blue-500/10   border-blue-500/20',
  Pro:        'text-brand-400  bg-brand-500/10  border-brand-500/20',
  Starter:    'text-emerald-400 bg-emerald-500/10 border-emerald-500/20',
};

export default function SubscriptionsPage() {
  const [search, setSearch] = useState('');

  const filtered = subscriptions.filter(
    (s) =>
      s.customer.toLowerCase().includes(search.toLowerCase()) ||
      s.plan.toLowerCase().includes(search.toLowerCase()),
  );

  const totalMRR = subscriptions
    .filter((s) => s.status === 'active')
    .reduce((acc, s) => acc + (s.interval === 'year' ? s.amount / 12 : s.amount), 0);

  const activeCount   = subscriptions.filter((s) => s.status === 'active').length;
  const cancelledCount = subscriptions.filter((s) => s.status === 'cancelled').length;
  const pastDueCount  = subscriptions.filter((s) => s.status === 'past_due').length;

  return (
    <div className="space-y-5 animate-fade-in">
      {/* Stats */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {[
          { label: 'MRR',        value: formatCurrency(totalMRR),    icon: <DollarSign className="w-4 h-4" />, color: '#6272f0' },
          { label: 'Active',     value: activeCount,                  icon: <Users     className="w-4 h-4" />, color: '#22d3a5' },
          { label: 'Cancelled',  value: cancelledCount,               icon: <XCircle   className="w-4 h-4" />, color: '#f43f5e' },
          { label: 'Past Due',   value: pastDueCount,                 icon: <TrendingUp className="w-4 h-4" />, color: '#f59e0b' },
        ].map((s) => (
          <div key={s.label} className="card p-4">
            <div className="flex items-center justify-between mb-2">
              <p className="text-xs text-white/30 uppercase tracking-wider">{s.label}</p>
              <span style={{ color: s.color }}>{s.icon}</span>
            </div>
            <p className="font-num font-bold text-2xl text-white">{s.value}</p>
          </div>
        ))}
      </div>

      {/* Filter */}
      <div className="card p-4 flex items-center gap-3">
        <div className="flex-1 max-w-sm">
          <Input
            placeholder="Search subscriptions…"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            icon={<Search className="w-4 h-4" />}
          />
        </div>
        <Button variant="secondary" size="sm" icon={<RefreshCcw className="w-3.5 h-3.5" />} className="ml-auto">
          Sync
        </Button>
      </div>

      {/* Table */}
      <div className="card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-white/[0.06] bg-white/[0.01]">
                {['Customer', 'Plan', 'Amount', 'Status', 'Next Billing', 'Seats', ''].map((h) => (
                  <th key={h} className="px-5 py-3.5 text-left text-[11px] font-semibold uppercase tracking-wider text-white/25">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {filtered.map((sub) => (
                <tr key={sub.id} className="border-b border-white/[0.03] hover:bg-white/[0.02] transition-colors">
                  <td className="px-5 py-4">
                    <div className="flex items-center gap-3">
                      <Avatar name={sub.customer} size="sm" />
                      <div>
                        <p className="text-sm font-medium text-white">{sub.customer}</p>
                        <p className="text-xs text-white/30">{sub.email}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-5 py-4">
                    <span className={`text-xs font-semibold px-2.5 py-1 rounded-full border ${planColors[sub.plan]}`}>
                      {sub.plan}
                    </span>
                  </td>
                  <td className="px-5 py-4">
                    <p className="font-num font-medium text-white text-sm">{formatCurrency(sub.amount)}</p>
                    <p className="text-xs text-white/30">/ {sub.interval}</p>
                  </td>
                  <td className="px-5 py-4">
                    <Badge variant={statusToBadge(sub.status)} dot>
                      {sub.status.replace('_', ' ').replace(/\b\w/g, (c) => c.toUpperCase())}
                    </Badge>
                  </td>
                  <td className="px-5 py-4 font-num text-xs text-white/40">{sub.nextBilling}</td>
                  <td className="px-5 py-4">
                    <div className="flex items-center gap-1.5">
                      <Users className="w-3.5 h-3.5 text-white/20" />
                      <span className="text-sm text-white/60">{sub.seats}</span>
                    </div>
                  </td>
                  <td className="px-5 py-4">
                    <button className="w-7 h-7 flex items-center justify-center rounded-lg hover:bg-white/5 text-white/30 hover:text-white/60 transition-all">
                      <MoreHorizontal className="w-4 h-4" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
