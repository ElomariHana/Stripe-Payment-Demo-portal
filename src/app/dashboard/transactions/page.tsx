'use client';
import { useState } from 'react';
import { Search, Filter, Download, ChevronLeft, ChevronRight } from 'lucide-react';
import { transactions } from '@/lib/data';
import { formatCurrency, formatDate } from '@/lib/utils';
import { Badge, statusToBadge } from '@/components/ui/Badge';
import { Avatar } from '@/components/ui/Avatar';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';

const METHOD_ICONS: Record<string, string> = {
  visa: '💳', mastercard: '💳', paypal: '🅿️', stripe: '⚡',
};

const STATUSES = ['All', 'Completed', 'Failed', 'Pending', 'Refunded'];
const PAGE_SIZE = 8;

export default function TransactionsPage() {
  const [search, setSearch] = useState('');
  const [activeStatus, setActiveStatus] = useState('All');
  const [page, setPage] = useState(1);

  const filtered = transactions.filter((tx) => {
    const matchSearch =
      tx.customer.toLowerCase().includes(search.toLowerCase()) ||
      tx.email.toLowerCase().includes(search.toLowerCase()) ||
      tx.id.toLowerCase().includes(search.toLowerCase());
    const matchStatus =
      activeStatus === 'All' ||
      tx.status.toLowerCase() === activeStatus.toLowerCase();
    return matchSearch && matchStatus;
  });

  const totalPages = Math.ceil(filtered.length / PAGE_SIZE);
  const paginated = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  return (
    <div className="space-y-5 animate-fade-in">
      {/* Summary row */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {[
          { label: 'Total', count: transactions.length,                               color: 'text-white'        },
          { label: 'Completed', count: transactions.filter(t => t.status === 'completed').length, color: 'text-emerald-400' },
          { label: 'Failed',    count: transactions.filter(t => t.status === 'failed').length,    color: 'text-red-400'     },
          { label: 'Pending',   count: transactions.filter(t => t.status === 'pending').length,   color: 'text-amber-400'   },
        ].map((s) => (
          <div key={s.label} className="card p-4">
            <p className="text-xs text-white/30 uppercase tracking-wider">{s.label}</p>
            <p className={`font-num font-bold text-2xl mt-1 ${s.color}`}>{s.count}</p>
          </div>
        ))}
      </div>

      {/* Filters */}
      <div className="card p-4 flex flex-col sm:flex-row gap-3 items-start sm:items-center">
        <div className="flex-1 w-full sm:max-w-xs">
          <Input
            placeholder="Search transactions…"
            value={search}
            onChange={(e) => { setSearch(e.target.value); setPage(1); }}
            icon={<Search className="w-4 h-4" />}
          />
        </div>

        <div className="flex items-center gap-1.5 bg-white/5 rounded-xl p-1 border border-white/[0.06]">
          {STATUSES.map((s) => (
            <button
              key={s}
              onClick={() => { setActiveStatus(s); setPage(1); }}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
                activeStatus === s
                  ? 'bg-brand-600 text-white'
                  : 'text-white/40 hover:text-white/70'
              }`}
            >
              {s}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-2 sm:ml-auto">
          <Button variant="secondary" size="sm" icon={<Filter className="w-3.5 h-3.5" />}>
            Filter
          </Button>
          <Button variant="secondary" size="sm" icon={<Download className="w-3.5 h-3.5" />}>
            Export
          </Button>
        </div>
      </div>

      {/* Table */}
      <div className="card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-white/[0.06] bg-white/[0.01]">
                {['Transaction', 'Customer', 'Method', 'Date', 'Status', 'Amount'].map((h) => (
                  <th key={h} className="px-5 py-3.5 text-left text-[11px] font-semibold uppercase tracking-wider text-white/25">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {paginated.length === 0 ? (
                <tr>
                  <td colSpan={6} className="px-5 py-16 text-center text-white/30 text-sm">
                    No transactions match your search.
                  </td>
                </tr>
              ) : (
                paginated.map((tx) => (
                  <tr key={tx.id} className="border-b border-white/[0.03] hover:bg-white/[0.02] transition-colors">
                    <td className="px-5 py-3.5">
                      <p className="font-mono text-xs text-white/40">{tx.id}</p>
                      <p className="text-xs text-white/60 mt-0.5">{tx.description}</p>
                    </td>
                    <td className="px-5 py-3.5">
                      <div className="flex items-center gap-2.5">
                        <Avatar name={tx.customer} size="xs" />
                        <div>
                          <p className="text-sm text-white font-medium">{tx.customer}</p>
                          <p className="text-xs text-white/30">{tx.email}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-5 py-3.5">
                      <span className="text-sm">{METHOD_ICONS[tx.method] ?? '💳'}</span>
                      <span className="text-xs text-white/40 ml-1.5 capitalize">{tx.method}</span>
                    </td>
                    <td className="px-5 py-3.5 text-xs text-white/40 font-num">{formatDate(tx.date)}</td>
                    <td className="px-5 py-3.5">
                      <Badge variant={statusToBadge(tx.status)} dot>
                        {tx.status.charAt(0).toUpperCase() + tx.status.slice(1)}
                      </Badge>
                    </td>
                    <td className="px-5 py-3.5 text-right">
                      <span className={`font-num font-semibold text-sm ${
                        tx.status === 'refunded' ? 'text-amber-400' :
                        tx.status === 'failed'   ? 'text-red-400/60 line-through' : 'text-white'
                      }`}>
                        {formatCurrency(tx.amount)}
                      </span>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        {totalPages > 1 && (
          <div className="flex items-center justify-between px-5 py-3.5 border-t border-white/[0.06]">
            <span className="text-xs text-white/30">
              Showing {(page - 1) * PAGE_SIZE + 1}–{Math.min(page * PAGE_SIZE, filtered.length)} of {filtered.length}
            </span>
            <div className="flex items-center gap-2">
              <button
                onClick={() => setPage((p) => Math.max(1, p - 1))}
                disabled={page === 1}
                className="w-8 h-8 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center hover:bg-white/10 disabled:opacity-30 disabled:cursor-not-allowed transition-all"
              >
                <ChevronLeft className="w-4 h-4 text-white/60" />
              </button>
              {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => (
                <button
                  key={p}
                  onClick={() => setPage(p)}
                  className={`w-8 h-8 rounded-lg text-xs font-medium transition-all ${
                    p === page
                      ? 'bg-brand-600 text-white'
                      : 'bg-white/5 border border-white/10 text-white/50 hover:bg-white/10'
                  }`}
                >
                  {p}
                </button>
              ))}
              <button
                onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                disabled={page === totalPages}
                className="w-8 h-8 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center hover:bg-white/10 disabled:opacity-30 disabled:cursor-not-allowed transition-all"
              >
                <ChevronRight className="w-4 h-4 text-white/60" />
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
