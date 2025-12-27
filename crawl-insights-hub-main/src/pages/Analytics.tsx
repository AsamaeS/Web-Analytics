import { motion } from "framer-motion";
import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { ChartCard } from "@/components/dashboard/Charts";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  LineChart,
  Line,
  Legend,
  RadarChart,
  Radar,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
} from "recharts";
import {
  TrendingUp,
  TrendingDown,
  Activity,
  Zap,
  Clock,
  Target,
} from "lucide-react";
import { cn } from "@/lib/utils";

// Sample data
const monthlyTrendData = [
  { month: "Jan", documents: 120000, errors: 1200, avgTime: 2.1 },
  { month: "Feb", documents: 145000, errors: 980, avgTime: 1.9 },
  { month: "Mar", documents: 189000, errors: 1100, avgTime: 1.8 },
  { month: "Apr", documents: 210000, errors: 890, avgTime: 1.7 },
  { month: "May", documents: 245000, errors: 750, avgTime: 1.6 },
  { month: "Jun", documents: 278000, errors: 650, avgTime: 1.5 },
];

const sourcePerformanceData = [
  { source: "Hacker News", success: 99.8, speed: 1.2, volume: 45000 },
  { source: "TechCrunch", success: 99.5, speed: 1.8, volume: 32000 },
  { source: "Product Hunt", success: 98.9, speed: 2.1, volume: 28000 },
  { source: "Dev.to", success: 99.2, speed: 1.5, volume: 41000 },
  { source: "GitHub", success: 99.9, speed: 0.9, volume: 52000 },
];

const contentTypeData = [
  { name: "HTML", value: 45, color: "hsl(217, 91%, 60%)" },
  { name: "JSON", value: 25, color: "hsl(38, 92%, 50%)" },
  { name: "PDF", value: 15, color: "hsl(0, 84%, 60%)" },
  { name: "XML", value: 10, color: "hsl(189, 94%, 43%)" },
  { name: "Images", value: 5, color: "hsl(142, 71%, 45%)" },
];

const hourlyDistribution = Array.from({ length: 24 }, (_, i) => ({
  hour: `${i}:00`,
  requests: Math.floor(Math.random() * 1000 + 200),
  errors: Math.floor(Math.random() * 50),
}));

const radarData = [
  { metric: "Speed", A: 120, B: 110, fullMark: 150 },
  { metric: "Reliability", A: 98, B: 130, fullMark: 150 },
  { metric: "Coverage", A: 86, B: 130, fullMark: 150 },
  { metric: "Efficiency", A: 99, B: 100, fullMark: 150 },
  { metric: "Freshness", A: 85, B: 90, fullMark: 150 },
  { metric: "Volume", A: 65, B: 85, fullMark: 150 },
];

const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className="chart-tooltip">
        <p className="text-sm font-medium mb-1">{label}</p>
        {payload.map((entry: any, index: number) => (
          <p key={index} className="text-xs text-muted-foreground">
            {entry.name}:{" "}
            <span className="font-medium text-foreground">
              {typeof entry.value === "number"
                ? entry.value.toLocaleString()
                : entry.value}
            </span>
          </p>
        ))}
      </div>
    );
  }
  return null;
};

export default function Analytics() {
  const kpis = [
    {
      title: "Total Documents",
      value: "1.2M",
      change: "+12.5%",
      trend: "up",
      icon: Activity,
    },
    {
      title: "Avg. Response Time",
      value: "1.5s",
      change: "-18%",
      trend: "down",
      icon: Clock,
    },
    {
      title: "Success Rate",
      value: "99.4%",
      change: "+0.3%",
      trend: "up",
      icon: Target,
    },
    {
      title: "Processing Speed",
      value: "2.4K/min",
      change: "+25%",
      trend: "up",
      icon: Zap,
    },
  ];

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Page Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
        >
          <h1 className="text-3xl font-bold tracking-tight">Analytics</h1>
          <p className="text-muted-foreground mt-1">
            AI-powered insights and performance analytics
          </p>
        </motion.div>

        {/* KPI Row */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {kpis.map((kpi, index) => (
            <motion.div
              key={kpi.title}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
              className="bg-card border border-border rounded-xl p-5"
            >
              <div className="flex items-center justify-between mb-3">
                <div className="p-2 rounded-lg bg-muted">
                  <kpi.icon className="w-5 h-5 text-accent" />
                </div>
                <div
                  className={cn(
                    "flex items-center gap-1 text-sm font-medium",
                    kpi.trend === "up" ? "text-success" : "text-accent"
                  )}
                >
                  {kpi.trend === "up" ? (
                    <TrendingUp className="w-4 h-4" />
                  ) : (
                    <TrendingDown className="w-4 h-4" />
                  )}
                  {kpi.change}
                </div>
              </div>
              <p className="text-2xl font-bold">{kpi.value}</p>
              <p className="text-sm text-muted-foreground">{kpi.title}</p>
            </motion.div>
          ))}
        </div>

        {/* Charts Row 1 */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Monthly Trend */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.4 }}
            className="lg:col-span-2 bg-card border border-border rounded-xl p-6"
          >
            <div className="mb-6">
              <h3 className="text-lg font-semibold">Monthly Document Trend</h3>
              <p className="text-sm text-muted-foreground">
                Documents collected over time
              </p>
            </div>
            <div className="h-72">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={monthlyTrendData}>
                  <defs>
                    <linearGradient id="colorDocs" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="hsl(189, 94%, 43%)" stopOpacity={0.3} />
                      <stop offset="95%" stopColor="hsl(189, 94%, 43%)" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                  <XAxis
                    dataKey="month"
                    axisLine={false}
                    tickLine={false}
                    tick={{ fill: "hsl(var(--muted-foreground))", fontSize: 12 }}
                  />
                  <YAxis
                    axisLine={false}
                    tickLine={false}
                    tick={{ fill: "hsl(var(--muted-foreground))", fontSize: 12 }}
                    tickFormatter={(value) => `${value / 1000}K`}
                  />
                  <Tooltip content={<CustomTooltip />} />
                  <Area
                    type="monotone"
                    dataKey="documents"
                    stroke="hsl(189, 94%, 43%)"
                    strokeWidth={2}
                    fillOpacity={1}
                    fill="url(#colorDocs)"
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </motion.div>

          {/* Content Type Distribution */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.5 }}
            className="bg-card border border-border rounded-xl p-6"
          >
            <div className="mb-6">
              <h3 className="text-lg font-semibold">Content Types</h3>
              <p className="text-sm text-muted-foreground">
                Distribution by format
              </p>
            </div>
            <div className="h-48">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={contentTypeData}
                    cx="50%"
                    cy="50%"
                    innerRadius={50}
                    outerRadius={75}
                    paddingAngle={2}
                    dataKey="value"
                  >
                    {contentTypeData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip content={<CustomTooltip />} />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div className="grid grid-cols-2 gap-2 mt-4 pt-4 border-t border-border">
              {contentTypeData.map((item) => (
                <div key={item.name} className="flex items-center gap-2">
                  <div
                    className="w-2.5 h-2.5 rounded-full"
                    style={{ backgroundColor: item.color }}
                  />
                  <span className="text-xs text-muted-foreground">{item.name}</span>
                  <span className="text-xs font-medium ml-auto">{item.value}%</span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Charts Row 2 */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Source Performance */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.6 }}
            className="bg-card border border-border rounded-xl p-6"
          >
            <div className="mb-6">
              <h3 className="text-lg font-semibold">Source Performance</h3>
              <p className="text-sm text-muted-foreground">
                Success rate and volume by source
              </p>
            </div>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={sourcePerformanceData} layout="vertical">
                  <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                  <XAxis
                    type="number"
                    axisLine={false}
                    tickLine={false}
                    tick={{ fill: "hsl(var(--muted-foreground))", fontSize: 12 }}
                  />
                  <YAxis
                    type="category"
                    dataKey="source"
                    axisLine={false}
                    tickLine={false}
                    tick={{ fill: "hsl(var(--muted-foreground))", fontSize: 12 }}
                    width={100}
                  />
                  <Tooltip content={<CustomTooltip />} />
                  <Bar
                    dataKey="volume"
                    fill="hsl(189, 94%, 43%)"
                    radius={[0, 4, 4, 0]}
                    maxBarSize={20}
                  />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </motion.div>

          {/* Performance Radar */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.7 }}
            className="bg-card border border-border rounded-xl p-6"
          >
            <div className="mb-6">
              <h3 className="text-lg font-semibold">Performance Overview</h3>
              <p className="text-sm text-muted-foreground">
                Multi-dimensional performance analysis
              </p>
            </div>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <RadarChart data={radarData}>
                  <PolarGrid stroke="hsl(var(--border))" />
                  <PolarAngleAxis
                    dataKey="metric"
                    tick={{ fill: "hsl(var(--muted-foreground))", fontSize: 11 }}
                  />
                  <PolarRadiusAxis
                    tick={{ fill: "hsl(var(--muted-foreground))", fontSize: 10 }}
                    axisLine={false}
                  />
                  <Radar
                    name="Current"
                    dataKey="A"
                    stroke="hsl(189, 94%, 43%)"
                    fill="hsl(189, 94%, 43%)"
                    fillOpacity={0.3}
                  />
                  <Radar
                    name="Previous"
                    dataKey="B"
                    stroke="hsl(217, 91%, 60%)"
                    fill="hsl(217, 91%, 60%)"
                    fillOpacity={0.2}
                  />
                  <Legend />
                </RadarChart>
              </ResponsiveContainer>
            </div>
          </motion.div>
        </div>

        {/* Hourly Distribution */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.8 }}
          className="bg-card border border-border rounded-xl p-6"
        >
          <div className="mb-6">
            <h3 className="text-lg font-semibold">24-Hour Activity Distribution</h3>
            <p className="text-sm text-muted-foreground">
              Request volume and errors throughout the day
            </p>
          </div>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={hourlyDistribution}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                <XAxis
                  dataKey="hour"
                  axisLine={false}
                  tickLine={false}
                  tick={{ fill: "hsl(var(--muted-foreground))", fontSize: 10 }}
                  interval={3}
                />
                <YAxis
                  axisLine={false}
                  tickLine={false}
                  tick={{ fill: "hsl(var(--muted-foreground))", fontSize: 12 }}
                />
                <Tooltip content={<CustomTooltip />} />
                <Line
                  type="monotone"
                  dataKey="requests"
                  stroke="hsl(189, 94%, 43%)"
                  strokeWidth={2}
                  dot={false}
                />
                <Line
                  type="monotone"
                  dataKey="errors"
                  stroke="hsl(0, 84%, 60%)"
                  strokeWidth={2}
                  dot={false}
                />
                <Legend />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </motion.div>
      </div>
    </DashboardLayout>
  );
}
