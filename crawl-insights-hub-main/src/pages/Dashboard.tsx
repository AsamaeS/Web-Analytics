import { motion } from "framer-motion";
import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { KPICard } from "@/components/dashboard/KPICard";
import {
  CrawlActivityChart,
  SourceDistributionChart,
  HourlyActivityChart,
} from "@/components/dashboard/Charts";
import { RecentCrawlersTable } from "@/components/dashboard/RecentCrawlersTable";
import {
  FileText,
  Database,
  Bot,
  Activity,
  TrendingUp,
  AlertTriangle,
} from "lucide-react";

const kpiData = [
  {
    title: "Total Documents",
    value: "1.2M",
    change: { value: 12.5, trend: "up" as const },
    icon: FileText,
    description: "Collected this month",
  },
  {
    title: "Active Sources",
    value: "156",
    change: { value: 8, trend: "up" as const },
    icon: Database,
    description: "Configured sources",
  },
  {
    title: "Active Crawlers",
    value: "24",
    change: { value: 3, trend: "up" as const },
    icon: Bot,
    description: "Currently running",
  },
  {
    title: "Avg. Crawl Time",
    value: "2.4s",
    change: { value: 15, trend: "down" as const },
    icon: Activity,
    description: "Per document",
  },
  {
    title: "Success Rate",
    value: "99.2%",
    change: { value: 0.5, trend: "up" as const },
    icon: TrendingUp,
    description: "Last 24 hours",
  },
  {
    title: "Alerts",
    value: "3",
    change: { value: 2, trend: "down" as const },
    icon: AlertTriangle,
    iconColor: "text-warning",
    description: "Require attention",
  },
];

export default function Dashboard() {
  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Page Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
        >
          <h1 className="text-3xl font-bold tracking-tight">Dashboard</h1>
          <p className="text-muted-foreground mt-1">
            Overview of your data crawling and AI analytics platform
          </p>
        </motion.div>

        {/* KPI Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4">
          {kpiData.map((kpi, index) => (
            <KPICard
              key={kpi.title}
              title={kpi.title}
              value={kpi.value}
              change={kpi.change}
              icon={kpi.icon}
              iconColor={kpi.iconColor}
              description={kpi.description}
              delay={index}
            />
          ))}
        </div>

        {/* Charts Row */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2">
            <CrawlActivityChart />
          </div>
          <SourceDistributionChart />
        </div>

        {/* Table and Small Chart */}
        <div className="grid grid-cols-1 xl:grid-cols-4 gap-6">
          <div className="xl:col-span-3">
            <RecentCrawlersTable />
          </div>
          <HourlyActivityChart />
        </div>
      </div>
    </DashboardLayout>
  );
}
