'use client';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { transactions } from '@/lib/data';
import { formatCurrency, formatDate } from '@/lib/utils';
import { Badge, statusToBadge } from '@/components/ui/Badge';
import { Avatar } from '@/components/ui/Avatar';

const methodIcons: Record<string, string> = {
  visa:       '💳',
  mastercard: '💳',
  paypal:     '🅿️',
  stripe:     '⚡',
};

export function RecentTransactions() {
  const recent = transactions.slice(0, 6);

  return (
    <div
      className="card col-span-2 opacity-0 animate-slide-up delay-400"
      style={{ animationFillMode: 'forwards' }}
    >
      <div className="flex items-center justify-between px-6 py-4 border-b border-white/[0.06]">
        <div>
          <h2 className="section-title">Recent Transactions</h2>
          <p className="text-xs text-white/30 mt-0.5">{transactions.length} total transactions</p>
        </div>
        <Link
          href="/dashboard/transactions"
          className="flex items-center gap-1.5 text-xs font-medium text-brand-400 hover:text-brand-300 transition-colors group"
        >
          View all
          <ArrowUpRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </Link>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-white/[0.04]">
              {['Customer', 'Description', 'Method', 'Date', 'Status', 'Amount'].map((h) => (
                <th
                  key={h}
                  className="px-6 py-3 text-left text-[11px] font-semibold uppercase tracking-wider text-white/25"
                >
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {recent.map((tx, i) => (
              <tr
                key={tx.id}
                className="border-b border-white/[0.03] hover:bg-white/[0.02] transition-colors group"
                style={{ animationDelay: `${i * 60}ms` }}
              >
                <td className="px-6 py-3.5">
                  <div className="flex items-center gap-3">
                    <Avatar name={tx.customer} size="sm" />
                    <div>
                      <p className="text-sm font-medium text-white">{tx.customer}</p>
                      <p className="text-xs text-white/30">{tx.email}</p>
                    </div>
                  </div>
                </td>
                <td className="px-6 py-3.5">
                  <p className="text-sm text-white/60">{tx.description}</p>
                </td>
                <td className="px-6 py-3.5">
                  <span className="text-sm">
                    {methodIcons[tx.method] ?? '💳'}{' '}
                    <span className="text-white/40 capitalize text-xs">{tx.method}</span>
                  </span>
                </td>
                <td className="px-6 py-3.5">
                  <span className="text-xs text-white/40 font-num">{formatDate(tx.date)}</span>
                </td>
                <td className="px-6 py-3.5">
                  <Badge variant={statusToBadge(tx.status)} dot>
                    {tx.status.charAt(0).toUpperCase() + tx.status.slice(1)}
                  </Badge>
                </td>
                <td className="px-6 py-3.5 text-right">
                  <span
                    className={`font-num font-semibold text-sm ${
                      tx.status === 'refunded' ? 'text-amber-400' :
                      tx.status === 'failed'   ? 'text-red-400'   : 'text-white'
                    }`}
                  >
                    {tx.status === 'refunded' ? '−' : '+'}
                    {formatCurrency(tx.amount)}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
