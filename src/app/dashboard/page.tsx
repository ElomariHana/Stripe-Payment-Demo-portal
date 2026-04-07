import {
  DollarSign, Users, AlertCircle, BarChart2,
} from 'lucide-react';
import { statsData } from '@/lib/data';
import { StatCard } from '@/components/dashboard/StatCard';
import { RevenueChart } from '@/components/dashboard/RevenueChart';
import { RecentTransactions } from '@/components/dashboard/RecentTransactions';
import { ActivityFeed } from '@/components/dashboard/ActivityFeed';

export default function DashboardPage() {
  return (
    <div className="space-y-6">
      {/* Stats grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          title="Total Revenue"
          value={statsData.revenue.value}
          change={statsData.revenue.change}
          period={statsData.revenue.period}
          format="currency"
          sparkline={statsData.revenue.sparkline}
          icon={<DollarSign className="w-5 h-5" />}
          accentColor="#6272f0"
          delay={0}
        />
        <StatCard
          title="Subscriptions"
          value={statsData.subscriptions.value}
          change={statsData.subscriptions.change}
          period={statsData.subscriptions.period}
          format="number"
          sparkline={statsData.subscriptions.sparkline}
          icon={<Users className="w-5 h-5" />}
          accentColor="#22d3a5"
          delay={80}
        />
        <StatCard
          title="Failed Payments"
          value={statsData.failedPayments.value}
          change={statsData.failedPayments.change}
          period={statsData.failedPayments.period}
          format="number"
          sparkline={statsData.failedPayments.sparkline}
          icon={<AlertCircle className="w-5 h-5" />}
          accentColor="#f43f5e"
          delay={160}
        />
        <StatCard
          title="Avg. Revenue / User"
          value={statsData.avgRevenue.value}
          change={statsData.avgRevenue.change}
          period={statsData.avgRevenue.period}
          format="currency-small"
          sparkline={statsData.avgRevenue.sparkline}
          icon={<BarChart2 className="w-5 h-5" />}
          accentColor="#a78bfa"
          delay={240}
        />
      </div>

      {/* Chart + Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <div className="lg:col-span-2">
          <RevenueChart />
        </div>
        <div>
          <ActivityFeed />
        </div>
      </div>

      {/* Recent transactions */}
      <div className="grid grid-cols-1">
        <RecentTransactions />
      </div>
    </div>
  );
}
