"use client";

import { API_BASE_URL } from "@/lib/api";
import React, { useState, useEffect } from "react";
import { MoreHorizontal, Pencil, Trash2, Search, Settings2, ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import {
  Table,
  TableHeader,
  TableRow,
  TableHead,
  TableBody,
  TableCell,
} from "@/components/ui/table";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";

import { MilkAdjustmentDialog } from "@/components/app/milk-adjustment-dialog";
import { DeleteMilkAdjustmentDialog } from "@/components/app/delete-milk-adjustment-dialog";
import type { MilkAdjustmentEntry } from "@/lib/types";

export function MilkAdjustmentTable({ onAdjustmentChange }: { onAdjustmentChange?: () => void }) {
  const { toast } = useToast();
  const getCurrentMonthStr = () => (new Date().getMonth() + 1).toString();
  const getCurrentYearStr = () => new Date().getFullYear().toString();

  const [history, setHistory] = useState<MilkAdjustmentEntry[]>([]);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false);
  const [selectedEntry, setSelectedEntry] = useState<MilkAdjustmentEntry | null>(null);

  const [searchQuery, setSearchQuery] = useState("");
  const [selectedMonth, setSelectedMonth] = useState<string>(getCurrentMonthStr());
  const [selectedYear, setSelectedYear] = useState<string>(getCurrentYearStr());
  const [selectedMilkType, setSelectedMilkType] = useState<string>("all");

  const [page, setPage] = useState(0);
  const [totalPages, setTotalPages] = useState(1);
  const [isLoading, setIsLoading] = useState(false);

  const fetchAdjustments = async () => {
    setIsLoading(true);
    try {
      const yearParam = selectedYear === "all" ? new Date().getFullYear().toString() : selectedYear;
      const monthParam = selectedMonth === "all" ? (new Date().getMonth() + 1).toString() : selectedMonth;
      
      const token = localStorage.getItem('token');
      const res = await fetch(`${API_BASE_URL}/api/stock-adjustments?year=${yearParam}&month=${monthParam}&page=${page}&size=10`, {
        headers: {
          Authorization: `Bearer ${token}`
        }
      });
      if (res.ok) {
        const data = await res.json();
        setHistory(data.content || []);
        setTotalPages(data.totalPages || 1);
      } else {
        toast({ title: "Error", description: "Failed to fetch stock adjustments.", variant: "destructive" });
      }
    } catch (error) {
      console.error("Failed to fetch adjustments", error);
      toast({ title: "Error", description: "Network error while fetching stock adjustments.", variant: "destructive" });
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchAdjustments();
  }, [selectedYear, selectedMonth, page]);

  // Reset page to 0 when filters change
  useEffect(() => {
    setPage(0);
  }, [selectedYear, selectedMonth, selectedMilkType, searchQuery]);

  const handleAdd = () => {
    setSelectedEntry(null);
    setIsDialogOpen(true);
  };

  const handleEdit = (entry: MilkAdjustmentEntry) => {
    setSelectedEntry(entry);
    setIsDialogOpen(true);
  };

  const handleDelete = (entry: MilkAdjustmentEntry) => {
    setSelectedEntry(entry);
    setIsDeleteDialogOpen(true);
  };

  const confirmDelete = async () => {
    if (selectedEntry) {
      try {
        const token = localStorage.getItem('token');
        const res = await fetch(`${API_BASE_URL}/api/stock-adjustments/${selectedEntry.id}`, {
          method: 'DELETE',
          headers: {
            Authorization: `Bearer ${token}`
          }
        });
        if (res.ok) {
          toast({ title: "Success", description: "Stock adjustment deleted." });
          setIsDeleteDialogOpen(false);
          setSelectedEntry(null);
          // If this was the last item on the page and we're not on page 0, go to previous page
          if (history.length === 1 && page > 0) {
             setPage(p => p - 1);
          } else {
             fetchAdjustments();
          }
          onAdjustmentChange?.();
        } else {
          toast({ title: "Error", description: "Failed to delete adjustment.", variant: "destructive" });
        }
      } catch (error) {
        console.error(error);
        toast({ title: "Error", description: "Network error while deleting entry.", variant: "destructive" });
      }
    }
  };

  const handleSave = async (data: Omit<MilkAdjustmentEntry, 'id'>) => {
    try {
      const token = localStorage.getItem('token');
      if (selectedEntry) {
        // Edit
        const res = await fetch(`${API_BASE_URL}/api/stock-adjustments/${selectedEntry.id}`, {
          method: 'PUT',
          headers: { 
            'Content-Type': 'application/json',
             Authorization: `Bearer ${token}`
          },
          body: JSON.stringify(data),
        });
        if (res.ok) {
          toast({ title: "Success", description: "Stock adjustment updated." });
          setIsDialogOpen(false);
          setSelectedEntry(null);
          fetchAdjustments();
          onAdjustmentChange?.();
        } else {
          toast({ title: "Error", description: "Failed to update adjustment.", variant: "destructive" });
        }
      } else {
        // Add
        const res = await fetch(`${API_BASE_URL}/api/stock-adjustments`, {
          method: 'POST',
          headers: { 
             'Content-Type': 'application/json',
             Authorization: `Bearer ${token}`
          },
          body: JSON.stringify(data),
        });
        if (res.ok) {
          toast({ title: "Success", description: "Stock adjustment recorded." });
          setIsDialogOpen(false);
          setSelectedEntry(null);
          setPage(0); // Go to first page to see the new entry
          fetchAdjustments();
          onAdjustmentChange?.();
        } else {
           toast({ title: "Error", description: "Failed to record adjustment.", variant: "destructive" });
        }
      }
    } catch (error) {
      console.error(error);
      toast({ title: "Error", description: "Network error while saving entry.", variant: "destructive" });
    }
  };

  const onDialogOpenChange = (open: boolean) => {
    setIsDialogOpen(open);
    if (!open) {
      setSelectedEntry(null);
    }
  };

  // Client-side filtering applies to the current page only for these filters
  const filteredHistory = history.filter((entry) => {
    const matchesSearch =
      entry.reason.toLowerCase().includes(searchQuery.toLowerCase()) ||
      entry.quantity.toString().includes(searchQuery);

    const matchesMilkType = selectedMilkType === "all" || entry.type.toLowerCase() === selectedMilkType.toLowerCase();

    return matchesSearch && matchesMilkType;
  });

  const availableYears = ["2024", "2025", "2026", "2027"];

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row gap-4">
        <div className="flex gap-4">
          <Select value={selectedYear} onValueChange={setSelectedYear}>
            <SelectTrigger className="w-[120px] bg-white rounded-full shadow-sm border-0 h-11 focus:ring-0">
              <SelectValue placeholder="Year" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Years</SelectItem>
              {availableYears.map(year => (
                <SelectItem key={year} value={year}>{year}</SelectItem>
              ))}
            </SelectContent>
          </Select>

          <Select value={selectedMonth} onValueChange={setSelectedMonth}>
            <SelectTrigger className="w-[140px] bg-white rounded-full shadow-sm border-0 h-11 focus:ring-0">
              <SelectValue placeholder="Month" />
            </SelectTrigger>
            <SelectContent className="max-h-[300px]">
              <SelectItem value="all">All Months</SelectItem>
              <SelectItem value="1">January</SelectItem>
              <SelectItem value="2">February</SelectItem>
              <SelectItem value="3">March</SelectItem>
              <SelectItem value="4">April</SelectItem>
              <SelectItem value="5">May</SelectItem>
              <SelectItem value="6">June</SelectItem>
              <SelectItem value="7">July</SelectItem>
              <SelectItem value="8">August</SelectItem>
              <SelectItem value="9">September</SelectItem>
              <SelectItem value="10">October</SelectItem>
              <SelectItem value="11">November</SelectItem>
              <SelectItem value="12">December</SelectItem>
            </SelectContent>
          </Select>

          <Select value={selectedMilkType} onValueChange={setSelectedMilkType}>
            <SelectTrigger className="w-[130px] bg-white rounded-full shadow-sm border-0 h-11 focus:ring-0">
              <SelectValue placeholder="Milk Type" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Types</SelectItem>
              <SelectItem value="cow">Cow</SelectItem>
              <SelectItem value="buffalo">Buffalo</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="relative flex-1">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
          <Input
            type="search"
            placeholder="Search by reason or quantity..."
            className="pl-11 bg-white rounded-full shadow-sm h-11 transition-all duration-300 focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
      </div>

      <Card className="shadow-sm">
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle>Adjustment History</CardTitle>
          <Button onClick={handleAdd} className="bg-blue-500 text-white hover:bg-blue-600 transition-colors duration-300 shadow-sm">
            <Settings2 className="mr-2 h-4 w-4" /> Adjust Stock
          </Button>
        </CardHeader>
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Date</TableHead>
                <TableHead>Milk Type</TableHead>
                <TableHead>Removed (Liters)</TableHead>
                <TableHead>Reason</TableHead>
                <TableHead className="text-right">Action</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {isLoading ? (
                <TableRow>
                  <TableCell colSpan={5} className="h-24 text-center text-muted-foreground">
                    Loading...
                  </TableCell>
                </TableRow>
              ) : filteredHistory.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={5} className="h-24 text-center text-muted-foreground">
                    No adjustments found.
                  </TableCell>
                </TableRow>
              ) : (
                filteredHistory.map((entry) => (
                  <TableRow key={entry.id} className="hover:bg-muted/50">
                    <TableCell suppressHydrationWarning>{new Date(entry.date).toLocaleDateString()}</TableCell>
                    <TableCell className="font-medium text-foreground">
                       {entry.type === 'COW' ? 'Cow' : 'Buffalo'}
                    </TableCell>
                    <TableCell className="text-destructive font-semibold">-{entry.quantity} L</TableCell>
                    <TableCell className="max-w-[200px] truncate" title={entry.reason}>{entry.reason}</TableCell>
                    <TableCell className="text-right">
                      <DropdownMenu modal={false}>
                        <DropdownMenuTrigger asChild>
                          <Button variant="ghost" className="h-8 w-8 p-0">
                            <span className="sr-only">Open menu</span>
                            <MoreHorizontal className="h-4 w-4" />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                          <DropdownMenuItem onClick={() => handleEdit(entry)}>
                            <Pencil className="mr-2 h-4 w-4" />
                            Edit
                          </DropdownMenuItem>
                          <DropdownMenuItem
                            onClick={() => handleDelete(entry)}
                            className="text-destructive focus:text-destructive-foreground focus:bg-destructive"
                          >
                            <Trash2 className="mr-2 h-4 w-4" />
                            Delete
                          </DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </TableCell>
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>
        </CardContent>
        {totalPages > 1 && !isLoading && (
          <CardFooter className="flex items-center justify-between py-4 border-t bg-muted/20">
            <div className="text-sm text-muted-foreground">
              Showing page {page + 1} of {totalPages}
            </div>
            <div className="flex gap-2">
              <Button
                variant="outline"
                size="sm"
                onClick={() => setPage(p => Math.max(0, p - 1))}
                disabled={page === 0}
              >
                <ChevronLeft className="h-4 w-4 mr-1" /> Previous
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={() => setPage(p => Math.min(totalPages - 1, p + 1))}
                disabled={page === totalPages - 1}
              >
                Next <ChevronRight className="h-4 w-4 ml-1" />
              </Button>
            </div>
          </CardFooter>
        )}
      </Card>

      <MilkAdjustmentDialog
        isOpen={isDialogOpen}
        onOpenChange={onDialogOpenChange}
        onSave={handleSave}
        entry={selectedEntry}
      />
      <DeleteMilkAdjustmentDialog
        isOpen={isDeleteDialogOpen}
        onOpenChange={setIsDeleteDialogOpen}
        onConfirm={confirmDelete}
      />
    </div>
  );
}
