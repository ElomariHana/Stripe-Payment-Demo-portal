'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  LayoutDashboard, ArrowLeftRight, CreditCard, Receipt, Settings,
  Zap, Bell, LogOut, ChevronRight, TrendingUp,
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { currentUser } from '@/lib/data';
import { Avatar } from '@/components/ui/Avatar';

const navItems = [
  { label: 'Dashboard',     href: '/dashboard',                     icon: LayoutDashboard },
  { label: 'Transactions',  href: '/dashboard/transactions',        icon: ArrowLeftRight  },
  { label: 'Subscriptions', href: '/dashboard/subscriptions',       icon: TrendingUp      },
  { label: 'Billing',       href: '/dashboard/billing',             icon: Receipt         },
  { label: 'Settings',      href: '/dashboard/settings',            icon: Settings        },
];

export function Sidebar() {
  const path = usePathname();

  return (
    <aside className="fixed inset-y-0 left-0 z-40 w-64 flex flex-col bg-[#0d1425] border-r border-white/[0.06]">
      {/* Logo */}
      <div className="h-16 flex items-center gap-3 px-6 border-b border-white/[0.06]">
        <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-brand-500 to-brand-700 flex items-center justify-center shadow-glow">
          <Zap className="w-4 h-4 text-white" fill="currentColor" />
        </div>
        <span className="font-display font-bold text-lg text-white tracking-tight">PayFlow</span>
        <span className="ml-auto text-[10px] font-medium px-1.5 py-0.5 rounded-md bg-brand-500/20 text-brand-400 border border-brand-500/20">
          BETA
        </span>
      </div>

      {/* Nav */}
      <nav className="flex-1 overflow-y-auto py-5 px-3 space-y-1">
        <p className="px-3 mb-3 text-[10px] font-semibold uppercase tracking-widest text-white/20">Main</p>
        {navItems.map(({ label, href, icon: Icon }) => {
          const active = path === href || (href !== '/dashboard' && path.startsWith(href));
          return (
            <Link
              key={href}
              href={href}
              className={cn(
                'group flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-150',
                active
                  ? 'bg-brand-600/15 text-white border border-brand-500/20'
                  : 'text-white/50 hover:text-white hover:bg-white/5',
              )}
            >
              <Icon
                className={cn(
                  'w-4 h-4 transition-all',
                  active ? 'text-brand-400' : 'text-white/30 group-hover:text-white/70',
                )}
              />
              {label}
              {active && <ChevronRight className="ml-auto w-3.5 h-3.5 text-brand-400" />}
            </Link>
          );
        })}

        <div className="pt-4 mt-4 border-t border-white/[0.06]">
          <p className="px-3 mb-3 text-[10px] font-semibold uppercase tracking-widest text-white/20">Account</p>
          <Link
            href="/dashboard/settings"
            className="group flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium text-white/50 hover:text-white hover:bg-white/5 transition-all"
          >
            <Bell className="w-4 h-4 text-white/30 group-hover:text-white/70" />
            Notifications
            <span className="ml-auto flex items-center justify-center w-5 h-5 rounded-full bg-brand-600 text-[10px] font-bold text-white">3</span>
          </Link>
        </div>
      </nav>

      {/* Current plan teaser */}
      <div className="mx-3 mb-3 p-3.5 rounded-xl bg-gradient-to-br from-brand-900/60 to-brand-950/80 border border-brand-500/15">
        <div className="flex items-center justify-between mb-2">
          <span className="text-xs font-medium text-brand-400">Pro Plan</span>
          <span className="text-[10px] text-white/30">1,842 / 10k</span>
        </div>
        <div className="w-full h-1.5 bg-white/5 rounded-full overflow-hidden">
          <div className="h-full rounded-full bg-gradient-to-r from-brand-500 to-brand-400" style={{ width: '18.42%' }} />
        </div>
        <p className="mt-2 text-[11px] text-white/30">18% of transaction limit</p>
      </div>

      {/* User */}
      <div className="p-3 border-t border-white/[0.06]">
        <div className="flex items-center gap-3 px-2 py-2 rounded-xl hover:bg-white/5 transition-all cursor-pointer group">
          <Avatar name={currentUser.name} size="sm" />
          <div className="flex-1 min-w-0">
            <p className="text-sm font-medium text-white truncate">{currentUser.name}</p>
            <p className="text-xs text-white/30 truncate">{currentUser.email}</p>
          </div>
          <LogOut className="w-4 h-4 text-white/20 group-hover:text-white/50 shrink-0 transition-all" />
        </div>
      </div>
    </aside>
  );
}
