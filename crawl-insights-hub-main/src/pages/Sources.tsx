import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { StatusBadge } from "@/components/dashboard/StatusBadge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import {
  Plus,
  Search,
  Filter,
  Globe,
  Rss,
  HardDrive,
  MoreHorizontal,
  Edit,
  Trash2,
  ExternalLink,
  Calendar,
  FileText,
  Database,
  RefreshCw
} from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { cn } from "@/lib/utils";
import { api, Source } from "@/services/api";
import { toast } from "sonner";

const typeIcons = {
  URL: Globe,
  RSS: Rss,
  FTP: HardDrive,
};

const typeColors = {
  URL: "text-accent bg-accent/10",
  RSS: "text-warning bg-warning/10",
  FTP: "text-secondary bg-secondary/10",
};

export default function Sources() {
  const [sources, setSources] = useState<Source[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const [typeFilter, setTypeFilter] = useState<string>("all");
  const [statusFilter, setStatusFilter] = useState<string>("all");

  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);
  const [newSource, setNewSource] = useState({
    type: "URL" as "URL" | "RSS" | "FTP",
    endpoint: "",
    frequency: "0 * * * *",
    rate_limit: 60,
    status: "ACTIVE" as "ACTIVE" | "INACTIVE"
  });

  const loadSources = async () => {
    try {
      setLoading(true);
      const data = await api.getSources();
      setSources(data);
    } catch (error) {
      toast.error("Failed to load sources");
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadSources();
  }, []);

  const handleAddSource = async () => {
    try {
      if (!newSource.endpoint) {
        toast.error("Endpoint is required");
        return;
      }
      await api.createSource(newSource);
      toast.success("Source added successfully");
      setIsAddDialogOpen(false);
      loadSources();
    } catch (error) {
      toast.error("Failed to add source");
      console.error(error);
    }
  };

  const handleDeleteSource = async (id: string) => {
    if (!confirm("Are you sure you want to delete this source?")) return;
    try {
      await api.deleteSource(id);
      toast.success("Source deleted");
      loadSources();
    } catch (error) {
      toast.error("Failed to delete source");
    }
  };

  const toggleStatus = async (source: Source) => {
    try {
      const newStatus = source.status === "ACTIVE" ? "INACTIVE" : "ACTIVE";
      await api.updateSource(source._id!, { status: newStatus });
      toast.success(`Source ${newStatus.toLowerCase()}`);
      loadSources();
    } catch (error) {
      toast.error("Failed to update status");
    }
  };

  const filteredSources = sources.filter((source) => {
    const matchesSearch =
      source.endpoint.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesType = typeFilter === "all" || source.type === typeFilter;
    const matchesStatus = statusFilter === "all" || source.status === statusFilter;
    return matchesSearch && matchesType && matchesStatus;
  });

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Page Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4"
        >
          <div>
            <h1 className="text-3xl font-bold tracking-tight">Sources</h1>
            <p className="text-muted-foreground mt-1">
              Manage your data sources and crawl configurations
            </p>
          </div>
          <div className="flex gap-2">
            <Button variant="outline" size="icon" onClick={loadSources} disabled={loading}>
              <RefreshCw className={cn("w-4 h-4", loading && "animate-spin")} />
            </Button>
            <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
              <DialogTrigger asChild>
                <Button className="gap-2 bg-accent hover:bg-accent/90 text-accent-foreground">
                  <Plus className="w-4 h-4" />
                  Add Source
                </Button>
              </DialogTrigger>
              <DialogContent className="sm:max-w-[500px]">
                <DialogHeader>
                  <DialogTitle>Add New Source</DialogTitle>
                  <DialogDescription>
                    Configure a new data source for crawling
                  </DialogDescription>
                </DialogHeader>
                <div className="grid gap-4 py-4">
                  <div className="grid gap-2">
                    <Label htmlFor="url">Endpoint URL</Label>
                    <Input
                      id="url"
                      placeholder="https://example.com"
                      value={newSource.endpoint}
                      onChange={(e) => setNewSource({ ...newSource, endpoint: e.target.value })}
                    />
                  </div>
                  <div className="grid gap-2">
                    <Label htmlFor="type">Source Type</Label>
                    <Select value={newSource.type} onValueChange={(v: any) => setNewSource({ ...newSource, type: v })}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select type" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="URL">Web URL</SelectItem>
                        <SelectItem value="RSS">RSS Feed</SelectItem>
                        <SelectItem value="FTP">FTP Source</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="grid gap-2">
                      <Label htmlFor="frequency">Frequency (Cron)</Label>
                      <Input
                        id="frequency"
                        placeholder="0 * * * *"
                        value={newSource.frequency}
                        onChange={(e) => setNewSource({ ...newSource, frequency: e.target.value })}
                      />
                    </div>
                    <div className="grid gap-2">
                      <Label htmlFor="rate-limit">Rate Limit (req/m)</Label>
                      <Input
                        id="rate-limit"
                        type="number"
                        value={newSource.rate_limit}
                        onChange={(e) => setNewSource({ ...newSource, rate_limit: parseInt(e.target.value) || 0 })}
                      />
                    </div>
                  </div>
                </div>
                <DialogFooter>
                  <Button variant="outline" onClick={() => setIsAddDialogOpen(false)}>Cancel</Button>
                  <Button className="bg-accent hover:bg-accent/90 text-accent-foreground" onClick={handleAddSource}>
                    Add Source
                  </Button>
                </DialogFooter>
              </DialogContent>
            </Dialog>
          </div>
        </motion.div>

        {/* Filters */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.1 }}
          className="flex flex-col sm:flex-row gap-4"
        >
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input
              placeholder="Search endpoints..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10"
            />
          </div>
          <div className="flex gap-2">
            <Select value={typeFilter} onValueChange={setTypeFilter}>
              <SelectTrigger className="w-[140px]">
                <Filter className="w-4 h-4 mr-2" />
                <SelectValue placeholder="Type" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Types</SelectItem>
                <SelectItem value="URL">Web URL</SelectItem>
                <SelectItem value="RSS">RSS Feed</SelectItem>
                <SelectItem value="FTP">FTP Source</SelectItem>
              </SelectContent>
            </Select>
            <Select value={statusFilter} onValueChange={setStatusFilter}>
              <SelectTrigger className="w-[140px]">
                <SelectValue placeholder="Status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Status</SelectItem>
                <SelectItem value="ACTIVE">Active</SelectItem>
                <SelectItem value="INACTIVE">Inactive</SelectItem>
                <SelectItem value="ERROR">Error</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </motion.div>

        {/* Sources Grid */}
        {loading ? (
          <div className="flex justify-center py-12">
            <RefreshCw className="w-8 h-8 animate-spin text-accent" />
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
            {filteredSources.map((source, index) => {
              const TypeIcon = typeIcons[source.type] || Globe;
              return (
                <motion.div
                  key={source._id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: 0.2 + index * 0.05 }}
                  className="bg-card border border-border rounded-xl p-5 hover:border-accent/30 hover:shadow-lg transition-all group"
                >
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-center gap-3">
                      <div
                        className={cn(
                          "w-10 h-10 rounded-lg flex items-center justify-center",
                          typeColors[source.type]
                        )}
                      >
                        <TypeIcon className="w-5 h-5" />
                      </div>
                      <div>
                        <h3 className="font-semibold truncate max-w-[150px]">{source.endpoint}</h3>
                        <p className="text-xs text-muted-foreground">
                          {source.type} Source
                        </p>
                      </div>
                    </div>
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button
                          variant="ghost"
                          size="icon"
                          className="h-8 w-8 transition-opacity"
                        >
                          <MoreHorizontal className="w-4 h-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuItem className="gap-2" onClick={() => toggleStatus(source)}>
                          <Edit className="w-4 h-4" />
                          {source.status === "ACTIVE" ? "Pause" : "Resume"}
                        </DropdownMenuItem>
                        <DropdownMenuItem className="gap-2" onClick={() => window.open(source.endpoint, "_blank")}>
                          <ExternalLink className="w-4 h-4" />
                          Open URL
                        </DropdownMenuItem>
                        <DropdownMenuItem className="gap-2 text-destructive" onClick={() => handleDeleteSource(source._id!)}>
                          <Trash2 className="w-4 h-4" />
                          Delete
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </div>

                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <StatusBadge status={source.status === "ACTIVE" ? "running" : source.status === "ERROR" ? "failed" : "idle"} />
                      <span className="text-xs text-muted-foreground">
                        {source.frequency}
                      </span>
                    </div>

                    <div className="grid grid-cols-2 gap-3 pt-3 border-t border-border">
                      <div className="flex items-center gap-2">
                        <FileText className="w-4 h-4 text-muted-foreground" />
                        <div>
                          <p className="text-xs text-muted-foreground">Rate Limit</p>
                          <p className="text-sm font-medium">
                            {source.rate_limit} req/m
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <Calendar className="w-4 h-4 text-muted-foreground" />
                        <div>
                          <p className="text-xs text-muted-foreground">Created</p>
                          <p className="text-sm font-medium">{new Date(source.created_at!).toLocaleDateString()}</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        )}

        {!loading && filteredSources.length === 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-12"
          >
            <div className="w-16 h-16 rounded-full bg-muted flex items-center justify-center mx-auto mb-4">
              <Database className="w-8 h-8 text-muted-foreground" />
            </div>
            <h3 className="text-lg font-semibold mb-2">No sources found</h3>
            <p className="text-muted-foreground mb-4">
              Try adding your first crawler source
            </p>
            <Button variant="outline" onClick={() => {
              setSearchQuery("");
              setTypeFilter("all");
              setStatusFilter("all");
            }}>
              Clear Filters
            </Button>
          </motion.div>
        )}
      </div>
    </DashboardLayout>
  );
}
