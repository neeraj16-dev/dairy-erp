"use client";

import React, { useState } from "react";
import { MoreHorizontal, Pencil, Trash2, Search, Settings2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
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

import { MilkAdjustmentDialog } from "@/components/app/milk-adjustment-dialog";
import { DeleteMilkAdjustmentDialog } from "@/components/app/delete-milk-adjustment-dialog";
import type { MilkAdjustmentEntry } from "@/lib/types";

// Mock Data
const initialHistory: MilkAdjustmentEntry[] = [
  { id: '1', date: '2026-03-30', milkType: 'Cow', quantityRemoved: 15.5, reason: 'Spoiled due to temp failure' },
  { id: '2', date: '2026-03-29', milkType: 'Buffalo', quantityRemoved: 5, reason: 'Personal consumption' },
  { id: '3', date: '2026-03-28', milkType: 'Cow', quantityRemoved: 10, reason: 'Transferred to chilling plant B' },
];

export function MilkAdjustmentTable() {
  const getCurrentMonthStr = () => (new Date().getMonth() + 1).toString();
  const getCurrentYearStr = () => new Date().getFullYear().toString();

  const [history, setHistory] = useState(initialHistory);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false);
  const [selectedEntry, setSelectedEntry] = useState<MilkAdjustmentEntry | null>(null);

  const [searchQuery, setSearchQuery] = useState("");
  const [selectedMonth, setSelectedMonth] = useState<string>(getCurrentMonthStr());
  const [selectedYear, setSelectedYear] = useState<string>(getCurrentYearStr());
  const [selectedMilkType, setSelectedMilkType] = useState<string>("all");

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

  const confirmDelete = () => {
    if (selectedEntry) {
      setHistory(history.filter((e) => e.id !== selectedEntry.id));
      setIsDeleteDialogOpen(false);
      setSelectedEntry(null);
    }
  };

  const handleSave = (data: Omit<MilkAdjustmentEntry, 'id'>) => {
    if (selectedEntry) {
      // Edit
      setHistory(history.map((s) => (s.id === selectedEntry.id ? { ...selectedEntry, ...data } : s)));
    } else {
      // Add
      const newId = (history.length > 0 ? Math.max(...history.map(s => parseInt(s.id))) : 0) + 1;
      const newEntry: MilkAdjustmentEntry = {
        id: newId.toString(),
        ...data,
      };
      setHistory([newEntry, ...history].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()));
    }
    setIsDialogOpen(false);
    setSelectedEntry(null);
  };

  const onDialogOpenChange = (open: boolean) => {
    setIsDialogOpen(open);
    if (!open) {
      setSelectedEntry(null);
    }
  };

  const filteredHistory = history.filter((entry) => {
    // Search by reason or removed quantity
    const matchesSearch =
      entry.reason.toLowerCase().includes(searchQuery.toLowerCase()) ||
      entry.quantityRemoved.toString().includes(searchQuery);

    const entryDate = new Date(entry.date);
    const entryMonth = (entryDate.getMonth() + 1).toString();
    const entryYear = entryDate.getFullYear().toString();

    const matchesMonth = selectedMonth === "all" || entryMonth === selectedMonth;
    const matchesYear = selectedYear === "all" || entryYear === selectedYear;
    const matchesMilkType = selectedMilkType === "all" || entry.milkType === selectedMilkType;

    return matchesSearch && matchesMonth && matchesYear && matchesMilkType;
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
              <SelectItem value="Cow">Cow</SelectItem>
              <SelectItem value="Buffalo">Buffalo</SelectItem>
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
              {filteredHistory.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={5} className="h-24 text-center text-muted-foreground">
                    No adjustments found.
                  </TableCell>
                </TableRow>
              ) : (
                filteredHistory.map((entry) => (
                  <TableRow key={entry.id} className="hover:bg-muted/50">
                    <TableCell suppressHydrationWarning>{new Date(entry.date).toLocaleDateString()}</TableCell>
                    <TableCell className="font-medium text-foreground">{entry.milkType}</TableCell>
                    <TableCell className="text-destructive font-semibold">-{entry.quantityRemoved} L</TableCell>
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
