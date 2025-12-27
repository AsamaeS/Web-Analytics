import { motion } from "framer-motion";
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
} from "recharts";

interface ChartCardProps {
  title: string;
  description?: string;
  children: React.ReactNode;
  delay?: number;
}

export function ChartCard({ title, description, children, delay = 0 }: ChartCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: delay * 0.1, ease: "easeOut" }}
      className="bg-card border border-border rounded-xl p-6"
    >
      <div className="mb-6">
        <h3 className="text-lg font-semibold">{title}</h3>
        {description && (
          <p className="text-sm text-muted-foreground mt-1">{description}</p>
        )}
      </div>
      {children}
    </motion.div>
  );
}

// Sample data for charts
const crawlActivityData = [
  { date: "Mon", documents: 1200, requests: 3400 },
  { date: "Tue", documents: 1890, requests: 4200 },
  { date: "Wed", documents: 2390, requests: 5100 },
  { date: "Thu", documents: 3490, requests: 6800 },
  { date: "Fri", documents: 2780, requests: 5600 },
  { date: "Sat", documents: 1890, requests: 3200 },
  { date: "Sun", documents: 2390, requests: 4100 },
];

const sourceDistributionData = [
  { name: "Web URLs", value: 45, color: "hsl(204, 79%, 21%)" },
  { name: "RSS Feeds", value: 30, color: "hsl(189, 94%, 43%)" },
  { name: "FTP Sources", value: 15, color: "hsl(217, 91%, 60%)" },
  { name: "API Sources", value: 10, color: "hsl(142, 71%, 45%)" },
];

const hourlyActivityData = [
  { hour: "00", value: 120 },
  { hour: "02", value: 80 },
  { hour: "04", value: 60 },
  { hour: "06", value: 90 },
  { hour: "08", value: 280 },
  { hour: "10", value: 420 },
  { hour: "12", value: 380 },
  { hour: "14", value: 450 },
  { hour: "16", value: 520 },
  { hour: "18", value: 380 },
  { hour: "20", value: 240 },
  { hour: "22", value: 160 },
];

const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className="chart-tooltip">
        <p className="text-sm font-medium mb-1">{label}</p>
        {payload.map((entry: any, index: number) => (
          <p key={index} className="text-xs text-muted-foreground">
            {entry.name}: <span className="font-medium text-foreground">{entry.value.toLocaleString()}</span>
          </p>
        ))}
      </div>
    );
  }
  return null;
};

export function CrawlActivityChart() {
  return (
    <ChartCard
      title="Crawl Activity"
      description="Documents collected and requests made over time"
      delay={3}
    >
      <div className="h-64">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={crawlActivityData}>
            <defs>
              <linearGradient id="colorDocuments" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="hsl(189, 94%, 43%)" stopOpacity={0.3} />
                <stop offset="95%" stopColor="hsl(189, 94%, 43%)" stopOpacity={0} />
              </linearGradient>
              <linearGradient id="colorRequests" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="hsl(217, 91%, 60%)" stopOpacity={0.3} />
                <stop offset="95%" stopColor="hsl(217, 91%, 60%)" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
            <XAxis
              dataKey="date"
              axisLine={false}
              tickLine={false}
              tick={{ fill: "hsl(var(--muted-foreground))", fontSize: 12 }}
            />
            <YAxis
              axisLine={false}
              tickLine={false}
              tick={{ fill: "hsl(var(--muted-foreground))", fontSize: 12 }}
            />
            <Tooltip content={<CustomTooltip />} />
            <Area
              type="monotone"
              dataKey="documents"
              stroke="hsl(189, 94%, 43%)"
              strokeWidth={2}
              fillOpacity={1}
              fill="url(#colorDocuments)"
            />
            <Area
              type="monotone"
              dataKey="requests"
              stroke="hsl(217, 91%, 60%)"
              strokeWidth={2}
              fillOpacity={1}
              fill="url(#colorRequests)"
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
      <div className="flex items-center gap-6 mt-4 pt-4 border-t border-border">
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded-full bg-accent" />
          <span className="text-sm text-muted-foreground">Documents</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded-full bg-secondary" />
          <span className="text-sm text-muted-foreground">Requests</span>
        </div>
      </div>
    </ChartCard>
  );
}

export function SourceDistributionChart() {
  return (
    <ChartCard
      title="Source Distribution"
      description="Breakdown by source type"
      delay={4}
    >
      <div className="h-64 flex items-center justify-center">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={sourceDistributionData}
              cx="50%"
              cy="50%"
              innerRadius={60}
              outerRadius={90}
              paddingAngle={2}
              dataKey="value"
            >
              {sourceDistributionData.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={entry.color} />
              ))}
            </Pie>
            <Tooltip content={<CustomTooltip />} />
          </PieChart>
        </ResponsiveContainer>
      </div>
      <div className="grid grid-cols-2 gap-3 mt-4 pt-4 border-t border-border">
        {sourceDistributionData.map((item) => (
          <div key={item.name} className="flex items-center gap-2">
            <div
              className="w-3 h-3 rounded-full"
              style={{ backgroundColor: item.color }}
            />
            <span className="text-sm text-muted-foreground">{item.name}</span>
            <span className="text-sm font-medium ml-auto">{item.value}%</span>
          </div>
        ))}
      </div>
    </ChartCard>
  );
}

export function HourlyActivityChart() {
  return (
    <ChartCard
      title="Hourly Activity"
      description="Request distribution throughout the day"
      delay={5}
    >
      <div className="h-48">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={hourlyActivityData}>
            <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" vertical={false} />
            <XAxis
              dataKey="hour"
              axisLine={false}
              tickLine={false}
              tick={{ fill: "hsl(var(--muted-foreground))", fontSize: 10 }}
            />
            <YAxis
              axisLine={false}
              tickLine={false}
              tick={{ fill: "hsl(var(--muted-foreground))", fontSize: 10 }}
            />
            <Tooltip content={<CustomTooltip />} />
            <Bar
              dataKey="value"
              fill="hsl(189, 94%, 43%)"
              radius={[4, 4, 0, 0]}
              maxBarSize={24}
            />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </ChartCard>
  );
}
