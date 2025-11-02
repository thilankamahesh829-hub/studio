import { transactions, appointments, weeklyChartData } from '@/lib/data';
import { StatsCards } from '@/components/dashboard/stats-cards';
import { FinancialChart } from '@/components/dashboard/financial-chart';
import { AiSummary } from '@/components/dashboard/ai-summary';
import { RecentActivity } from '@/components/dashboard/recent-activity';
import { UpcomingAppointments } from '@/components/dashboard/upcoming-appointments';
import { PageHeader } from '@/components/page-header';

export default function DashboardPage() {
  return (
    <div className="flex flex-col gap-6">
      <PageHeader title="Dashboard" />
      <StatsCards transactions={transactions} />
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-5">
        <div className="lg:col-span-3">
          <FinancialChart data={weeklyChartData} />
        </div>
        <div className="lg:col-span-2">
            <AiSummary transactions={transactions} />
        </div>
      </div>
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-5">
        <div className="lg:col-span-3">
          <RecentActivity transactions={transactions} />
        </div>
        <div className="lg:col-span-2">
          <UpcomingAppointments appointments={appointments} />
        </div>
      </div>
    </div>
  );
}
