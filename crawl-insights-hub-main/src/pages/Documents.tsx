import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Search,
  Filter,
  FileText,
  FileJson,
  FileCode,
  Image as ImageIcon,
  Download,
  Eye,
  Trash2,
  ChevronLeft,
  ChevronRight,
  SortAsc,
  Grid3X3,
  List,
  RefreshCw,
  Database
} from "lucide-react";
import { cn } from "@/lib/utils";
import { api } from "@/services/api";
import { toast } from "sonner";

interface CrawledItem {
  _id: string;
  source_id: string;
  content: string;
  metadata: any;
  crawled_at: string;
}

const typeIcons: any = {
  html: FileCode,
  json: FileJson,
  xml: FileCode,
  pdf: FileText,
  image: ImageIcon,
};

const typeColors: any = {
  html: "bg-secondary/20 text-secondary",
  json: "bg-warning/20 text-warning",
  xml: "bg-accent/20 text-accent",
  pdf: "bg-destructive/20 text-destructive",
  image: "bg-success/20 text-success",
};

export default function Documents() {
  const [data, setData] = useState<CrawledItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const [viewMode, setViewMode] = useState<"list" | "grid">("list");

  const loadData = async () => {
    try {
      setLoading(true);
      const items = await api.getCrawledData();
      setData(items);
    } catch (error) {
      toast.error("Failed to load documents");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
    const interval = setInterval(loadData, 10000); // Auto-refresh every 10s
    return () => clearInterval(interval);
  }, []);

  const filteredDocuments = data.filter((doc) => {
    return doc.content.toLowerCase().includes(searchQuery.toLowerCase()) ||
      doc.source_id.toLowerCase().includes(searchQuery.toLowerCase());
  });

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Page Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="flex justify-between items-center"
        >
          <div>
            <h1 className="text-3xl font-bold tracking-tight">Documents</h1>
            <p className="text-muted-foreground mt-1">
              Browse and manage crawled documents
            </p>
          </div>
          <Button variant="outline" size="icon" onClick={loadData} disabled={loading}>
            <RefreshCw className={cn("w-4 h-4", loading && "animate-spin")} />
          </Button>
        </motion.div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.1 }}
          className="flex flex-wrap gap-6"
        >
          <div className="flex items-center gap-2">
            <span className="text-2xl font-bold">{data.length}</span>
            <span className="text-muted-foreground">Captured Items</span>
          </div>
          <div className="w-px h-6 bg-border" />
          <div className="flex items-center gap-2">
            <span className="text-2xl font-bold">100%</span>
            <span className="text-muted-foreground">NoSQL Health</span>
          </div>
        </motion.div>

        {/* Filters */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.2 }}
          className="flex flex-col lg:flex-row gap-4"
        >
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input
              placeholder="Search content or source..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10"
            />
          </div>
          <div className="flex flex-wrap gap-2">
            <div className="flex border border-border rounded-lg overflow-hidden">
              <Button
                variant={viewMode === "list" ? "secondary" : "ghost"}
                size="icon"
                className="rounded-none"
                onClick={() => setViewMode("list")}
              >
                <List className="w-4 h-4" />
              </Button>
              <Button
                variant={viewMode === "grid" ? "secondary" : "ghost"}
                size="icon"
                className="rounded-none"
                onClick={() => setViewMode("grid")}
              >
                <Grid3X3 className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </motion.div>

        {/* Documents Content */}
        {loading && data.length === 0 ? (
          <div className="flex justify-center py-12">
            <RefreshCw className="w-8 h-8 animate-spin text-accent" />
          </div>
        ) : filteredDocuments.length === 0 ? (
          <div className="text-center py-12 bg-muted/20 rounded-xl border border-dashed border-border">
            <Database className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
            <h3 className="text-lg font-semibold">No data captured yet</h3>
            <p className="text-muted-foreground">Make sure to add and activate sources in the Sources page.</p>
          </div>
        ) : viewMode === "list" ? (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.3 }}
            className="bg-card border border-border rounded-xl overflow-hidden"
          >
            <Table>
              <TableHeader>
                <TableRow className="bg-muted/30 hover:bg-muted/30">
                  <TableHead className="table-header">Content Snapshot</TableHead>
                  <TableHead className="table-header">Source ID</TableHead>
                  <TableHead className="table-header">Size</TableHead>
                  <TableHead className="table-header">Crawled At</TableHead>
                  <TableHead className="table-header text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredDocuments.map((doc, index) => (
                  <TableRow key={doc._id} className="hover:bg-muted/30 transition-colors">
                    <TableCell className="table-cell">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded bg-accent/10 flex items-center justify-center">
                          <FileText className="w-4 h-4 text-accent" />
                        </div>
                        <p className="font-medium truncate max-w-[400px]">{doc.content}</p>
                      </div>
                    </TableCell>
                    <TableCell className="table-cell text-muted-foreground font-mono text-xs">
                      {doc.source_id}
                    </TableCell>
                    <TableCell className="table-cell text-muted-foreground">
                      {doc.metadata?.length || 0} bytes
                    </TableCell>
                    <TableCell className="table-cell text-muted-foreground text-xs">
                      {new Date(doc.crawled_at).toLocaleString()}
                    </TableCell>
                    <TableCell className="table-cell text-right">
                      <Button variant="ghost" size="icon" className="h-8 w-8">
                        <Eye className="w-4 h-4" />
                      </Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </motion.div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {filteredDocuments.map((doc, index) => (
              <motion.div
                key={doc._id}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="bg-card border border-border rounded-xl p-4 hover:border-accent/30 hover:shadow-lg transition-all"
              >
                <div className="flex items-center gap-2 mb-3">
                  <Badge variant="outline" className="text-[10px] uppercase">NoSQL Record</Badge>
                  <span className="text-[10px] text-muted-foreground ml-auto">
                    {new Date(doc.crawled_at).toLocaleTimeString()}
                  </span>
                </div>
                <p className="text-sm line-clamp-3 mb-4 font-medium h-[60px]">{doc.content}</p>
                <div className="pt-3 border-t border-border flex items-center justify-between text-[11px] text-muted-foreground">
                  <span className="truncate max-w-[100px] font-mono">{doc.source_id}</span>
                  <span className="bg-muted px-1.5 py-0.5 rounded">{doc.metadata?.engine}</span>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </DashboardLayout>
  );
}
