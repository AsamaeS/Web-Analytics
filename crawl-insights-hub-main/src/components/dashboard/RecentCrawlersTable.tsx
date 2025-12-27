import { motion } from "framer-motion";
import { StatusBadge } from "./StatusBadge";
import { ExternalLink, MoreHorizontal, Play, Pause, RefreshCw } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

interface Crawler {
  id: string;
  name: string;
  url: string;
  type: "web" | "rss" | "ftp";
  status: "running" | "completed" | "failed" | "idle";
  lastRun: string;
  documentsCollected: number;
  frequency: string;
}

const crawlers: Crawler[] = [
  {
    id: "1",
    name: "Hacker News",
    url: "news.ycombinator.com",
    type: "web",
    status: "running",
    lastRun: "2 min ago",
    documentsCollected: 12543,
    frequency: "Every 30 min",
  },
  {
    id: "2",
    name: "TechCrunch RSS",
    url: "techcrunch.com/feed",
    type: "rss",
    status: "completed",
    lastRun: "15 min ago",
    documentsCollected: 8234,
    frequency: "Every hour",
  },
  {
    id: "3",
    name: "Company Blog",
    url: "blog.acme.com",
    type: "web",
    status: "failed",
    lastRun: "1 hour ago",
    documentsCollected: 3421,
    frequency: "Every 2 hours",
  },
  {
    id: "4",
    name: "Data Archive FTP",
    url: "ftp.data-archive.org",
    type: "ftp",
    status: "idle",
    lastRun: "3 hours ago",
    documentsCollected: 45123,
    frequency: "Daily",
  },
  {
    id: "5",
    name: "Product Hunt",
    url: "producthunt.com",
    type: "web",
    status: "running",
    lastRun: "Just now",
    documentsCollected: 2341,
    frequency: "Every 15 min",
  },
];

export function RecentCrawlersTable() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: 0.6, ease: "easeOut" }}
      className="bg-card border border-border rounded-xl overflow-hidden"
    >
      <div className="p-6 border-b border-border">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-lg font-semibold">Active Crawlers</h3>
            <p className="text-sm text-muted-foreground mt-1">
              Real-time status of your web crawlers
            </p>
          </div>
          <Button variant="outline" size="sm" className="gap-2">
            <RefreshCw className="w-4 h-4" />
            Refresh
          </Button>
        </div>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-border bg-muted/30">
              <th className="table-header text-left table-cell">Source</th>
              <th className="table-header text-left table-cell">Type</th>
              <th className="table-header text-left table-cell">Status</th>
              <th className="table-header text-left table-cell">Last Run</th>
              <th className="table-header text-right table-cell">Documents</th>
              <th className="table-header text-left table-cell">Frequency</th>
              <th className="table-header text-right table-cell">Actions</th>
            </tr>
          </thead>
          <tbody>
            {crawlers.map((crawler, index) => (
              <motion.tr
                key={crawler.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.3, delay: 0.7 + index * 0.05 }}
                className="border-b border-border last:border-0 hover:bg-muted/30 transition-colors"
              >
                <td className="table-cell">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-lg bg-muted flex items-center justify-center">
                      <ExternalLink className="w-4 h-4 text-muted-foreground" />
                    </div>
                    <div>
                      <p className="font-medium">{crawler.name}</p>
                      <p className="text-xs text-muted-foreground">{crawler.url}</p>
                    </div>
                  </div>
                </td>
                <td className="table-cell">
                  <span className="text-sm capitalize px-2 py-1 bg-muted rounded-md">
                    {crawler.type}
                  </span>
                </td>
                <td className="table-cell">
                  <StatusBadge status={crawler.status} />
                </td>
                <td className="table-cell text-muted-foreground">
                  {crawler.lastRun}
                </td>
                <td className="table-cell text-right font-medium">
                  {crawler.documentsCollected.toLocaleString()}
                </td>
                <td className="table-cell text-muted-foreground">
                  {crawler.frequency}
                </td>
                <td className="table-cell text-right">
                  <div className="flex items-center justify-end gap-1">
                    {crawler.status === "running" ? (
                      <Button variant="ghost" size="icon" className="h-8 w-8">
                        <Pause className="w-4 h-4" />
                      </Button>
                    ) : (
                      <Button variant="ghost" size="icon" className="h-8 w-8">
                        <Play className="w-4 h-4" />
                      </Button>
                    )}
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="icon" className="h-8 w-8">
                          <MoreHorizontal className="w-4 h-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuItem>View Details</DropdownMenuItem>
                        <DropdownMenuItem>Edit Configuration</DropdownMenuItem>
                        <DropdownMenuItem>View Logs</DropdownMenuItem>
                        <DropdownMenuItem className="text-destructive">
                          Delete
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </div>
                </td>
              </motion.tr>
            ))}
          </tbody>
        </table>
      </div>
    </motion.div>
  );
}
