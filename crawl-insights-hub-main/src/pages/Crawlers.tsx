import { useState } from "react";
import { motion } from "framer-motion";
import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { StatusBadge } from "@/components/dashboard/StatusBadge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Progress } from "@/components/ui/progress";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Search,
  Filter,
  Play,
  Pause,
  RefreshCw,
  Clock,
  FileText,
  AlertCircle,
  CheckCircle2,
  XCircle,
  Loader2,
} from "lucide-react";
import { cn } from "@/lib/utils";

interface Crawler {
  id: string;
  name: string;
  url: string;
  status: "running" | "completed" | "failed" | "idle" | "pending";
  progress: number;
  documentsProcessed: number;
  totalDocuments: number;
  startTime: string;
  duration: string;
  errorCount: number;
  successRate: number;
}

const crawlers: Crawler[] = [
  {
    id: "1",
    name: "Hacker News Crawler",
    url: "news.ycombinator.com",
    status: "running",
    progress: 67,
    documentsProcessed: 8432,
    totalDocuments: 12500,
    startTime: "10:24 AM",
    duration: "23m 45s",
    errorCount: 3,
    successRate: 99.2,
  },
  {
    id: "2",
    name: "TechCrunch Feed",
    url: "techcrunch.com/feed",
    status: "completed",
    progress: 100,
    documentsProcessed: 8234,
    totalDocuments: 8234,
    startTime: "9:15 AM",
    duration: "1h 12m",
    errorCount: 0,
    successRate: 100,
  },
  {
    id: "3",
    name: "Company Blog",
    url: "blog.acme.com",
    status: "failed",
    progress: 34,
    documentsProcessed: 1162,
    totalDocuments: 3421,
    startTime: "11:00 AM",
    duration: "15m 32s",
    errorCount: 45,
    successRate: 87.3,
  },
  {
    id: "4",
    name: "Data Archive FTP",
    url: "ftp.data-archive.org",
    status: "pending",
    progress: 0,
    documentsProcessed: 0,
    totalDocuments: 45123,
    startTime: "Scheduled 2:00 PM",
    duration: "-",
    errorCount: 0,
    successRate: 0,
  },
  {
    id: "5",
    name: "Product Hunt",
    url: "producthunt.com",
    status: "running",
    progress: 23,
    documentsProcessed: 538,
    totalDocuments: 2341,
    startTime: "11:45 AM",
    duration: "5m 12s",
    errorCount: 1,
    successRate: 99.8,
  },
];

const statusIcons = {
  running: Loader2,
  completed: CheckCircle2,
  failed: XCircle,
  idle: Clock,
  pending: Clock,
};

export default function Crawlers() {
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("all");

  const filteredCrawlers = crawlers.filter((crawler) => {
    const matchesSearch =
      crawler.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      crawler.url.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus = statusFilter === "all" || crawler.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const stats = {
    running: crawlers.filter((c) => c.status === "running").length,
    completed: crawlers.filter((c) => c.status === "completed").length,
    failed: crawlers.filter((c) => c.status === "failed").length,
    pending: crawlers.filter((c) => c.status === "pending" || c.status === "idle").length,
  };

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Page Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
        >
          <h1 className="text-3xl font-bold tracking-tight">Crawl Status</h1>
          <p className="text-muted-foreground mt-1">
            Monitor real-time crawler progress and performance
          </p>
        </motion.div>

        {/* Status Overview Cards */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.1 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-4"
        >
          <StatusCard
            label="Running"
            count={stats.running}
            icon={Loader2}
            color="text-accent"
            bgColor="bg-accent/10"
            animate
          />
          <StatusCard
            label="Completed"
            count={stats.completed}
            icon={CheckCircle2}
            color="text-success"
            bgColor="bg-success/10"
          />
          <StatusCard
            label="Failed"
            count={stats.failed}
            icon={XCircle}
            color="text-destructive"
            bgColor="bg-destructive/10"
          />
          <StatusCard
            label="Pending"
            count={stats.pending}
            icon={Clock}
            color="text-muted-foreground"
            bgColor="bg-muted"
          />
        </motion.div>

        {/* Filters */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.2 }}
          className="flex flex-col sm:flex-row gap-4"
        >
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input
              placeholder="Search crawlers..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10"
            />
          </div>
          <Select value={statusFilter} onValueChange={setStatusFilter}>
            <SelectTrigger className="w-[160px]">
              <Filter className="w-4 h-4 mr-2" />
              <SelectValue placeholder="Status" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Status</SelectItem>
              <SelectItem value="running">Running</SelectItem>
              <SelectItem value="completed">Completed</SelectItem>
              <SelectItem value="failed">Failed</SelectItem>
              <SelectItem value="pending">Pending</SelectItem>
            </SelectContent>
          </Select>
        </motion.div>

        {/* Crawlers List */}
        <div className="space-y-4">
          {filteredCrawlers.map((crawler, index) => {
            const StatusIcon = statusIcons[crawler.status];
            return (
              <motion.div
                key={crawler.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: 0.3 + index * 0.05 }}
                className="bg-card border border-border rounded-xl p-5 hover:border-accent/30 transition-all"
              >
                <div className="flex flex-col lg:flex-row lg:items-center gap-4">
                  {/* Left: Info */}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-3 mb-2">
                      <div
                        className={cn(
                          "w-8 h-8 rounded-lg flex items-center justify-center",
                          crawler.status === "running" && "bg-accent/10 text-accent",
                          crawler.status === "completed" && "bg-success/10 text-success",
                          crawler.status === "failed" && "bg-destructive/10 text-destructive",
                          (crawler.status === "idle" || crawler.status === "pending") &&
                            "bg-muted text-muted-foreground"
                        )}
                      >
                        <StatusIcon
                          className={cn(
                            "w-4 h-4",
                            crawler.status === "running" && "animate-spin"
                          )}
                        />
                      </div>
                      <div>
                        <h3 className="font-semibold">{crawler.name}</h3>
                        <p className="text-xs text-muted-foreground">{crawler.url}</p>
                      </div>
                      <StatusBadge status={crawler.status} />
                    </div>

                    {/* Progress Bar */}
                    {crawler.status !== "pending" && crawler.status !== "idle" && (
                      <div className="mt-4">
                        <div className="flex items-center justify-between text-sm mb-2">
                          <span className="text-muted-foreground">Progress</span>
                          <span className="font-medium">{crawler.progress}%</span>
                        </div>
                        <Progress
                          value={crawler.progress}
                          className={cn(
                            "h-2",
                            crawler.status === "failed" && "[&>div]:bg-destructive"
                          )}
                        />
                      </div>
                    )}
                  </div>

                  {/* Right: Stats */}
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4 lg:gap-6">
                    <StatItem
                      icon={FileText}
                      label="Documents"
                      value={`${crawler.documentsProcessed.toLocaleString()} / ${crawler.totalDocuments.toLocaleString()}`}
                    />
                    <StatItem
                      icon={Clock}
                      label="Duration"
                      value={crawler.duration}
                    />
                    <StatItem
                      icon={AlertCircle}
                      label="Errors"
                      value={crawler.errorCount.toString()}
                      valueColor={crawler.errorCount > 0 ? "text-destructive" : undefined}
                    />
                    <StatItem
                      icon={CheckCircle2}
                      label="Success Rate"
                      value={crawler.successRate > 0 ? `${crawler.successRate}%` : "-"}
                      valueColor={
                        crawler.successRate >= 99
                          ? "text-success"
                          : crawler.successRate >= 95
                          ? "text-warning"
                          : crawler.successRate > 0
                          ? "text-destructive"
                          : undefined
                      }
                    />
                  </div>

                  {/* Actions */}
                  <div className="flex items-center gap-2 lg:ml-4">
                    {crawler.status === "running" ? (
                      <Button variant="outline" size="sm" className="gap-2">
                        <Pause className="w-4 h-4" />
                        Pause
                      </Button>
                    ) : (
                      <Button variant="outline" size="sm" className="gap-2">
                        <Play className="w-4 h-4" />
                        Start
                      </Button>
                    )}
                    <Button variant="ghost" size="icon" className="h-8 w-8">
                      <RefreshCw className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </DashboardLayout>
  );
}

function StatusCard({
  label,
  count,
  icon: Icon,
  color,
  bgColor,
  animate,
}: {
  label: string;
  count: number;
  icon: typeof Loader2;
  color: string;
  bgColor: string;
  animate?: boolean;
}) {
  return (
    <div className="bg-card border border-border rounded-xl p-4">
      <div className="flex items-center gap-3">
        <div className={cn("w-10 h-10 rounded-lg flex items-center justify-center", bgColor)}>
          <Icon className={cn("w-5 h-5", color, animate && "animate-spin")} />
        </div>
        <div>
          <p className="text-2xl font-bold">{count}</p>
          <p className="text-sm text-muted-foreground">{label}</p>
        </div>
      </div>
    </div>
  );
}

function StatItem({
  icon: Icon,
  label,
  value,
  valueColor,
}: {
  icon: typeof Clock;
  label: string;
  value: string;
  valueColor?: string;
}) {
  return (
    <div className="flex items-center gap-2">
      <Icon className="w-4 h-4 text-muted-foreground flex-shrink-0" />
      <div className="min-w-0">
        <p className="text-xs text-muted-foreground">{label}</p>
        <p className={cn("text-sm font-medium truncate", valueColor)}>{value}</p>
      </div>
    </div>
  );
}
