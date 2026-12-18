"use client";

import { useState, useTransition, useMemo } from "react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Phone, Search, Loader2 } from "lucide-react";
import { toast } from "sonner";
import {
  updateTrialRequestStatus,
  type TrialRequest,
} from "@/app/actions/admin-trial-requests";

interface TrialRequestsTableProps {
  initialRequests: TrialRequest[];
}

export function TrialRequestsTable({
  initialRequests,
}: TrialRequestsTableProps) {
  const [requests, setRequests] = useState(initialRequests);
  const [isPending, startTransition] = useTransition();
  const [updatingId, setUpdatingId] = useState<number | null>(null);
  const [statusFilter, setStatusFilter] = useState<string>("all");
  const [businessTypeFilter, setBusinessTypeFilter] = useState<string>("all");
  const [searchQuery, setSearchQuery] = useState("");

  const handleStatusChange = (id: number, newStatus: TrialRequest["status"]) => {
    setUpdatingId(id);
    startTransition(async () => {
      const result = await updateTrialRequestStatus(id, newStatus);
      if (result.success) {
        toast.success("Status updated");
        setRequests((prev) =>
          prev.map((r) =>
            r.id === id
              ? { ...r, status: newStatus, reviewed_at: new Date().toISOString() }
              : r
          )
        );
      } else {
        toast.error(result.error || "Failed to update status");
      }
      setUpdatingId(null);
    });
  };

  const filteredRequests = useMemo(() => {
    return requests.filter((req) => {
      // Status filter
      if (statusFilter !== "all" && req.status !== statusFilter) return false;
      
      // Business type filter
      if (businessTypeFilter !== "all" && req.business_type !== businessTypeFilter) return false;
      
      // Search query (name, email, phone, business name)
      if (searchQuery) {
        const query = searchQuery.toLowerCase();
        const matchName = req.full_name?.toLowerCase().includes(query) || false;
        const matchEmail = req.email?.toLowerCase().includes(query) || false;
        const matchPhone = req.phone?.toLowerCase().includes(query) || false;
        const matchBusiness = req.business_name?.toLowerCase().includes(query) || false;
        if (!matchName && !matchEmail && !matchPhone && !matchBusiness) return false;
      }
      
      return true;
    });
  }, [requests, statusFilter, businessTypeFilter, searchQuery]);

  // Unique business types for filter dropdown
  const businessTypes = useMemo(() => {
    const types = new Set<string>();
    requests.forEach(r => {
      if (r.business_type) types.add(r.business_type);
    });
    return Array.from(types);
  }, [requests]);

  const renderStatusDropdown = (req: TrialRequest) => {
    const isThisRowLoading = isPending && updatingId === req.id;
    
    return (
      <div className="flex items-center gap-2">
        <Select
          value={req.status}
          onValueChange={(val) => handleStatusChange(req.id, val as TrialRequest["status"])}
          disabled={isThisRowLoading}
        >
          <SelectTrigger className="w-[140px] h-8 text-xs">
            <SelectValue placeholder="Status" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="pending">Pending</SelectItem>
            <SelectItem value="contacted">Contacted</SelectItem>
            <SelectItem value="converted">Converted</SelectItem>
            <SelectItem value="rejected">Rejected</SelectItem>
            {/* Legacy statuses */}
            <SelectItem value="auto_approved">Auto-Approved</SelectItem>
            <SelectItem value="approved">Approved</SelectItem>
          </SelectContent>
        </Select>
        {isThisRowLoading && <Loader2 className="w-4 h-4 animate-spin text-muted-foreground" />}
      </div>
    );
  };

  const statusBadge = (status: TrialRequest["status"]) => {
    switch (status) {
      case "pending":
        return <Badge className="bg-amber-500/20 text-amber-500 border-amber-500/30">Pending</Badge>;
      case "contacted":
        return <Badge className="bg-blue-500/20 text-blue-500 border-blue-500/30">Contacted</Badge>;
      case "converted":
      case "approved":
      case "auto_approved":
        return <Badge className="bg-green-500/20 text-green-500 border-green-500/30">{status === "converted" ? "Converted" : "Approved"}</Badge>;
      case "rejected":
        return <Badge variant="destructive">Rejected</Badge>;
      default:
        return <Badge variant="secondary">{status}</Badge>;
    }
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
        <div className="flex items-center gap-2 w-full md:w-auto">
          <div className="relative w-full md:w-64">
            <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
            <Input
              placeholder="Search..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-9 h-10"
            />
          </div>
          
          <Select value={statusFilter} onValueChange={setStatusFilter}>
            <SelectTrigger className="w-[140px] h-10">
              <SelectValue placeholder="Filter Status" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Statuses</SelectItem>
              <SelectItem value="pending">Pending</SelectItem>
              <SelectItem value="contacted">Contacted</SelectItem>
              <SelectItem value="converted">Converted</SelectItem>
              <SelectItem value="rejected">Rejected</SelectItem>
            </SelectContent>
          </Select>

          <Select value={businessTypeFilter} onValueChange={setBusinessTypeFilter}>
            <SelectTrigger className="w-[160px] h-10">
              <SelectValue placeholder="Business Type" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Types</SelectItem>
              {businessTypes.map(type => (
                <SelectItem key={type} value={type}>{type}</SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        
        <div className="text-sm text-muted-foreground">
          Showing {filteredRequests.length} of {requests.length} requests
        </div>
      </div>

      <div className="rounded-lg border bg-card overflow-x-auto">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="w-12">#</TableHead>
              <TableHead>Contact</TableHead>
              <TableHead>Phone / WhatsApp</TableHead>
              <TableHead>Business</TableHead>
              <TableHead>Location & Type</TableHead>
              <TableHead>Challenges</TableHead>
              <TableHead>Submitted</TableHead>
              <TableHead className="w-[180px]">Status</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filteredRequests.length === 0 ? (
              <TableRow>
                <TableCell colSpan={8} className="text-center py-8 text-muted-foreground">
                  No trial requests match your filters.
                </TableCell>
              </TableRow>
            ) : (
              filteredRequests.map((req, idx) => (
                <TableRow key={req.id}>
                  <TableCell className="text-muted-foreground">{idx + 1}</TableCell>
                  
                  <TableCell>
                    <div className="font-medium">{req.full_name || "—"}</div>
                    <div className="text-xs text-muted-foreground">{req.email}</div>
                  </TableCell>
                  
                  <TableCell>
                    {req.phone ? (
                      <a 
                        href={`https://wa.me/${req.phone.replace(/[^0-9]/g, '')}`} 
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-2 text-green-500 hover:text-green-600 font-bold transition-colors"
                      >
                        <Phone className="w-4 h-4" />
                        {req.phone}
                      </a>
                    ) : (
                      <span className="text-muted-foreground">—</span>
                    )}
                  </TableCell>
                  
                  <TableCell className="font-medium">
                    {req.business_name || "—"}
                  </TableCell>
                  
                  <TableCell>
                    <div className="text-sm">{req.city || "—"}</div>
                    <div className="text-xs text-muted-foreground mt-1 capitalize">{req.business_type || "—"}</div>
                  </TableCell>
                  
                  <TableCell>
                    <div className="flex flex-wrap gap-1 max-w-[200px]">
                      {req.challenges && req.challenges.length > 0 ? (
                        req.challenges.map(challenge => (
                          <Badge key={challenge} variant="secondary" className="text-[10px] px-1.5 py-0">
                            {challenge}
                          </Badge>
                        ))
                      ) : (
                        <span className="text-xs text-muted-foreground">—</span>
                      )}
                    </div>
                  </TableCell>
                  
                  <TableCell className="text-muted-foreground text-xs whitespace-nowrap">
                    {new Date(req.created_at || req.requested_at).toLocaleDateString(undefined, {
                      year: "numeric",
                      month: "short",
                      day: "numeric",
                      hour: "2-digit",
                      minute: "2-digit",
                    })}
                  </TableCell>
                  
                  <TableCell>
                    {renderStatusDropdown(req)}
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}