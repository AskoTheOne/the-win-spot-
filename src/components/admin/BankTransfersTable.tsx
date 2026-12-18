// src/components/admin/BankTransfersTable.tsx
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
import { 
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
  DialogDescription
} from "@/components/ui/dialog";
import { Search, Loader2, FileText, Check, X, ExternalLink, Eye } from "lucide-react";
import { toast } from "sonner";
import { 
  approveBankTransfer, 
  rejectBankTransfer, 
  type BankTransferRequest 
} from "@/app/actions/bank-transfers";

interface BankTransfersTableProps {
  initialRequests: BankTransferRequest[];
}

export function BankTransfersTable({
  initialRequests,
}: BankTransfersTableProps) {
  const [requests, setRequests] = useState(initialRequests);
  const [isPending, startTransition] = useTransition();
  const [updatingId, setUpdatingId] = useState<string | null>(null);
  
  // Filters
  const [statusFilter, setStatusFilter] = useState<string>("all");
  const [bankFilter, setBankFilter] = useState<string>("all");
  const [searchQuery, setSearchQuery] = useState("");

  // Dialog states
  const [confirmDialog, setConfirmDialog] = useState<{
    type: "approve" | "reject";
    id: string;
    refCode: string;
  } | null>(null);

  const [viewerUrl, setViewerUrl] = useState<string | null>(null);

  const handleAction = (id: string, actionType: "approve" | "reject") => {
    setUpdatingId(id);
    startTransition(async () => {
      const action = actionType === "approve" ? approveBankTransfer : rejectBankTransfer;
      const result = await action(id);

      if (result.success) {
        toast.success(`Request ${actionType === "approve" ? "approved" : "rejected"} successfully`);
        setRequests((prev) =>
          prev.map((r) =>
            r.id === id
              ? { ...r, status: actionType === "approve" ? "approved" : "rejected", reviewed_at: new Date().toISOString() }
              : r
          )
        );
      } else {
        toast.error(result.error || `Failed to ${actionType} request`);
      }
      setUpdatingId(null);
      setConfirmDialog(null);
    });
  };

  const filteredRequests = useMemo(() => {
    return requests.filter((req) => {
      // Status filter
      if (statusFilter !== "all" && req.status !== statusFilter) return false;
      
      // Bank filter
      if (bankFilter !== "all" && req.bank_name !== bankFilter) return false;
      
      // Search query (email, reference code, business name)
      if (searchQuery) {
        const query = searchQuery.toLowerCase();
        const matchEmail = req.profiles?.email?.toLowerCase().includes(query) || false;
        const matchRef = req.reference_code?.toLowerCase().includes(query) || false;
        const matchBusiness = req.profiles?.business_name?.toLowerCase().includes(query) || false;
        if (!matchEmail && !matchRef && !matchBusiness) return false;
      }
      
      return true;
    });
  }, [requests, statusFilter, bankFilter, searchQuery]);

  const uniqueBanks = useMemo(() => {
    const banks = new Set<string>();
    requests.forEach(r => {
      if (r.bank_name) banks.add(r.bank_name);
    });
    return Array.from(banks);
  }, [requests]);

  const statusBadge = (status: BankTransferRequest["status"]) => {
    switch (status) {
      case "pending":
        return <Badge className="bg-amber-500/20 text-amber-500 border-amber-500/30">Pending</Badge>;
      case "approved":
        return <Badge className="bg-green-500/20 text-green-500 border-green-500/30">Approved</Badge>;
      case "rejected":
        return <Badge variant="destructive">Rejected</Badge>;
      default:
        return <Badge variant="secondary">{status}</Badge>;
    }
  };

  return (
    <div className="space-y-4">
      {/* Search & Filters */}
      <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
        <div className="flex items-center gap-2 w-full md:w-auto">
          <div className="relative w-full md:w-64">
            <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
            <Input
              placeholder="Search by email, ref, business..."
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
              <SelectItem value="approved">Approved</SelectItem>
              <SelectItem value="rejected">Rejected</SelectItem>
            </SelectContent>
          </Select>

          <Select value={bankFilter} onValueChange={setBankFilter}>
            <SelectTrigger className="w-[160px] h-10">
              <SelectValue placeholder="Filter Bank" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Banks</SelectItem>
              {uniqueBanks.map(bank => (
                <SelectItem key={bank} value={bank}>{bank}</SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        
        <div className="text-sm text-muted-foreground">
          Showing {filteredRequests.length} of {requests.length} requests
        </div>
      </div>

      {/* Requests Table */}
      <div className="rounded-lg border bg-card overflow-x-auto shadow-sm">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="w-12">#</TableHead>
              <TableHead>User / Business</TableHead>
              <TableHead>Plan Details</TableHead>
              <TableHead>Bank / Ref Code</TableHead>
              <TableHead>Amount</TableHead>
              <TableHead>Receipt File</TableHead>
              <TableHead>Submitted</TableHead>
              <TableHead>Status</TableHead>
              <TableHead className="text-right w-[200px]">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filteredRequests.length === 0 ? (
              <TableRow>
                <TableCell colSpan={9} className="text-center py-8 text-muted-foreground">
                  No bank transfer requests match your filters.
                </TableCell>
              </TableRow>
            ) : (
              filteredRequests.map((req, idx) => {
                const isThisRowLoading = isPending && updatingId === req.id;
                return (
                  <TableRow key={req.id}>
                    <TableCell className="text-muted-foreground">{idx + 1}</TableCell>
                    
                    <TableCell>
                      <div className="font-semibold">{req.profiles?.business_name || "—"}</div>
                      <div className="text-xs text-muted-foreground">{req.profiles?.email || "—"}</div>
                    </TableCell>
                    
                    <TableCell>
                      <Badge variant="outline" className="text-xs font-semibold capitalize bg-purple-500/5 text-purple-400 border-purple-500/10">
                        {req.plan_type.replace("_", " ")}
                      </Badge>
                    </TableCell>
                    
                    <TableCell>
                      <div className="text-sm font-medium">{req.bank_name}</div>
                      <div className="text-xs font-mono text-purple-400 font-bold mt-0.5">{req.reference_code}</div>
                    </TableCell>
                    
                    <TableCell className="font-bold">
                      {Number(req.amount).toLocaleString()} MAD
                    </TableCell>
                    
                    <TableCell>
                      {req.receipt_url ? (
                        <div className="flex items-center gap-2">
                          <button
                            onClick={() => setViewerUrl(req.receipt_url)}
                            className="flex items-center gap-1.5 text-xs text-purple-400 hover:text-purple-300 font-semibold transition-colors"
                          >
                            <Eye className="w-3.5 h-3.5" />
                            View Receipt
                          </button>
                          <a
                            href={req.receipt_url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-muted-foreground hover:text-foreground"
                          >
                            <ExternalLink className="w-3 h-3" />
                          </a>
                        </div>
                      ) : (
                        <span className="text-muted-foreground text-xs">—</span>
                      )}
                    </TableCell>
                    
                    <TableCell className="text-muted-foreground text-xs whitespace-nowrap">
                      {new Date(req.created_at).toLocaleDateString(undefined, {
                        year: "numeric",
                        month: "short",
                        day: "numeric",
                        hour: "2-digit",
                        minute: "2-digit",
                      })}
                    </TableCell>
                    
                    <TableCell>
                      {statusBadge(req.status)}
                    </TableCell>
                    
                    <TableCell className="text-right">
                      {req.status === "pending" ? (
                        <div className="flex items-center justify-end gap-2">
                          <Button
                            size="sm"
                            variant="outline"
                            onClick={() => setConfirmDialog({ type: "reject", id: req.id, refCode: req.reference_code })}
                            disabled={isThisRowLoading}
                            className="h-8 border-red-500/30 text-red-500 hover:bg-red-500/10 hover:text-red-400 text-xs px-2.5 rounded-lg"
                          >
                            <X className="w-3.5 h-3.5 mr-1" />
                            Reject
                          </Button>
                          <Button
                            size="sm"
                            onClick={() => setConfirmDialog({ type: "approve", id: req.id, refCode: req.reference_code })}
                            disabled={isThisRowLoading}
                            className="h-8 bg-green-600 hover:bg-green-700 text-white text-xs px-2.5 rounded-lg font-bold"
                          >
                            {isThisRowLoading ? (
                              <Loader2 className="w-3.5 h-3.5 animate-spin mr-1" />
                            ) : (
                              <Check className="w-3.5 h-3.5 mr-1 stroke-[3]" />
                            )}
                            Approve
                          </Button>
                        </div>
                      ) : (
                        <span className="text-xs text-muted-foreground font-semibold uppercase">
                          Reviewed
                        </span>
                      )}
                    </TableCell>
                  </TableRow>
                );
              })
            )}
          </TableBody>
        </Table>
      </div>

      {/* Confirmation Dialog */}
      <Dialog open={!!confirmDialog} onOpenChange={(open) => !open && setConfirmDialog(null)}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle>Confirm {confirmDialog?.type === "approve" ? "Approval" : "Rejection"}</DialogTitle>
            <DialogDescription className="mt-2 text-sm">
              {confirmDialog?.type === "approve" ? (
                <>
                  Are you sure you want to <strong>approve</strong> bank transfer request <strong>{confirmDialog.refCode}</strong>? 
                  This will immediately upgrade the user's plan limits and activate their active period for this cycle.
                </>
              ) : (
                <>
                  Are you sure you want to <strong>reject</strong> bank transfer request <strong>{confirmDialog?.refCode}</strong>? 
                  The user's plan will remain unchanged.
                </>
              )}
            </DialogDescription>
          </DialogHeader>
          <DialogFooter className="mt-6 flex gap-2">
            <Button variant="outline" onClick={() => setConfirmDialog(null)} disabled={isPending}>
              Cancel
            </Button>
            <Button
              variant={confirmDialog?.type === "approve" ? "default" : "destructive"}
              onClick={() => confirmDialog && handleAction(confirmDialog.id, confirmDialog.type)}
              disabled={isPending}
              className={confirmDialog?.type === "approve" ? "bg-green-600 hover:bg-green-700 text-white font-bold" : ""}
            >
              {isPending && <Loader2 className="w-4 h-4 mr-2 animate-spin" />}
              Yes, Confirm
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Receipt Viewer Modal */}
      <Dialog open={!!viewerUrl} onOpenChange={(open) => !open && setViewerUrl(null)}>
        <DialogContent className="max-w-3xl p-4 flex flex-col items-center justify-center">
          <DialogHeader className="w-full mb-3 flex flex-row items-center justify-between border-b border-border/40 pb-2">
            <DialogTitle>Receipt Inspection</DialogTitle>
          </DialogHeader>
          
          {viewerUrl ? (
            viewerUrl.endsWith(".pdf") ? (
              <iframe 
                src={viewerUrl} 
                className="w-full h-[500px] border border-border/60 rounded-lg"
              />
            ) : (
              <div className="w-full max-h-[500px] overflow-auto flex items-center justify-center bg-muted/10 rounded-lg border border-border/40 p-2">
                <img 
                  src={viewerUrl} 
                  alt="Receipt Copy" 
                  className="max-w-full max-h-[460px] object-contain rounded"
                />
              </div>
            )
          ) : null}
          
          <DialogFooter className="w-full mt-4 flex justify-end gap-2 border-t border-border/40 pt-3">
            <a 
              href={viewerUrl || undefined} 
              target="_blank" 
              rel="noopener noreferrer" 
              className="inline-flex items-center justify-center gap-1.5 h-10 px-4 rounded-md border border-border text-sm font-semibold hover:bg-muted/50"
            >
              <ExternalLink className="w-4 h-4" />
              Open In New Tab
            </a>
            <Button onClick={() => setViewerUrl(null)}>
              Close
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
