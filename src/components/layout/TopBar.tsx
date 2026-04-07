'use client';
import { usePathname } from 'next/navigation';
import { Bell, Search, Plus, Calendar } from 'lucide-react';
import { Button } from '@/components/ui/Button';

const pageTitles: Record<string, { title: string; subtitle: string }> = {
  '/dashboard':                    { title: 'Overview',      subtitle: 'Welcome back, Alex 👋' },
  '/dashboard/transactions':       { title: 'Transactions',  subtitle: 'All payment activity' },
  '/dashboard/subscriptions':      { title: 'Subscriptions', subtitle: 'Active & recurring plans' },
  '/dashboard/billing':            { title: 'Billing',       subtitle: 'Manage your plan & payment methods' },
  '/dashboard/settings':           { title: 'Settings',      subtitle: 'Account preferences' },
};

export function TopBar() {
  const path = usePathname();
  const page = pageTitles[path] ?? { title: 'Dashboard', subtitle: '' };

  const dateStr = new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' });

  return (
    <header className="h-16 flex items-center justify-between px-6 border-b border-white/[0.06] bg-[#0d1425]/60 backdrop-blur-xl sticky top-0 z-30">
      <div>
        <h1 className="font-display font-bold text-lg text-white leading-none">{page.title}</h1>
        <p className="text-xs text-white/30 mt-0.5">{page.subtitle}</p>
      </div>

      <div className="flex items-center gap-3">
        {/* Date pill */}
        <div className="hidden md:flex items-center gap-2 px-3 py-1.5 rounded-lg bg-white/5 border border-white/[0.06]">
          <Calendar className="w-3.5 h-3.5 text-white/30" />
          <span className="text-xs text-white/40">{dateStr}</span>
        </div>

        {/* Search */}
        <button className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-white/5 border border-white/[0.06] hover:bg-white/10 transition-all group">
          <Search className="w-3.5 h-3.5 text-white/30" />
          <span className="text-xs text-white/30 hidden md:inline">Search...</span>
          <kbd className="hidden md:inline text-[10px] px-1.5 py-0.5 rounded bg-white/5 text-white/20 border border-white/10">⌘K</kbd>
        </button>

        {/* Notifications */}
        <button className="relative w-9 h-9 rounded-lg bg-white/5 border border-white/[0.06] hover:bg-white/10 flex items-center justify-center transition-all">
          <Bell className="w-4 h-4 text-white/50" />
          <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-brand-500 ring-2 ring-[#0d1425]" />
        </button>

        {/* CTA */}
        <Button size="sm" icon={<Plus className="w-3.5 h-3.5" />}>
          New
        </Button>
      </div>
    </header>
  );
}
