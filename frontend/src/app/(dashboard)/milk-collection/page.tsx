"use client";

import React, { useState } from "react";
import { Plus, Search, MoreHorizontal, Pencil, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";
import {
  Table,
  TableHeader,
  TableRow,
  TableHead,
  TableBody,
  TableCell,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { getMonth, getYear, setMonth, setYear } from "date-fns";

import { MilkEntryDialog } from "@/components/app/milk-entry-dialog";
import { DeleteMilkEntryDialog } from "@/components/app/delete-milk-entry-dialog";
import type { Farmer, MilkCollectionEntry } from "@/lib/types";

// Mock Data
const initialFarmers: Farmer[] = [
  { id: '1', code: "F001", name: "Sunil Kumar", village: "Rampur", phone: "9876543210", status: "Active", joinDate: "2023-01-15", address: "123 Main St, Rampur" },
  { id: '2', code: "F002", name: "Anita Desai", village: "Sitapur", phone: "9876543211", status: "Active", joinDate: "2023-02-20", address: "456 Oak Ave, Sitapur" },
  { id: '3', code: "F003", name: "Rajesh Singh", village: "Govindpur", phone: "9876543212", status: "Inactive", joinDate: "2023-03-10", address: "789 Pine Ln, Govindpur" },
];

const currentMonth = new Date().getMonth();
const currentYear = new Date().getFullYear();

// Helper to format date
const formatDate = (year: number, month: number, day: number) => {
    const d = new Date(year, month, day);
    return d.toISOString().split('T')[0];
}

const initialEntries: MilkCollectionEntry[] = [
  // Current month's data
  { id: '1', date: formatDate(currentYear, currentMonth, 20), farmerId: '1', type: 'Cow', quantity: 10, fat: 6.5, rate: 40, total: 400, status: "Paid" },
  { id: '2', date: formatDate(currentYear, currentMonth, 20), farmerId: '2', type: 'Buffalo', quantity: 15, fat: 7.2, rate: 42, total: 630, status: "Pending" },
  { id: '3', date: formatDate(currentYear, currentMonth, 19), farmerId: '1', type: 'Cow', quantity: 12, fat: 5.8, rate: 38, total: 456, status: "Paid" },
  { id: '4', date: formatDate(currentYear, currentMonth, 19), farmerId: '3', type: 'Goat', quantity: 8, fat: 4.1, rate: 34, total: 272, status: "Pending" },
  // Previous month's data
  { id: '5', date: formatDate(currentYear, currentMonth - 1, 15), farmerId: '1', type: 'Mixed', quantity: 11, fat: 6.2, rate: 40, total: 440, status: "Paid" },
  { id: '6', date: formatDate(currentYear, currentMonth - 1, 16), farmerId: '2', type: 'Buffalo', quantity: 14, fat: 7.0, rate: 42, total: 588, status: "Paid" },
   // Two months ago
  { id: '7', date: formatDate(currentYear, currentMonth - 2, 10), farmerId: '3', type: 'Goat', quantity: 9, fat: 4.5, rate: 34, total: 306, status: "Pending" },
];


export default function MilkCollectionPage() {
  const [farmers] = useState(initialFarmers);
  const [entries, setEntries] = useState(initialEntries);
  const [searchTerm, setSearchTerm] = useState("");
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false);
  const [selectedEntry, setSelectedEntry] = useState<MilkCollectionEntry | null>(null);
  
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [typeFilter, setTypeFilter] = useState("All");

  const getFarmerName = (farmerId: string) => {
    return farmers.find(f => f.id === farmerId)?.name || 'Unknown';
  }

  const handleAdd = () => {
    setSelectedEntry(null);
    setIsDialogOpen(true);
  };

  const handleEdit = (entry: MilkCollectionEntry) => {
    setSelectedEntry(entry);
    setIsDialogOpen(true);
  };

  const handleDelete = (entry: MilkCollectionEntry) => {
    setSelectedEntry(entry);
    setIsDeleteDialogOpen(true);
  };

  const confirmDelete = () => {
    if (selectedEntry) {
      setEntries(entries.filter((e) => e.id !== selectedEntry.id));
      setIsDeleteDialogOpen(false);
      setSelectedEntry(null);
    }
  };

  const handleSave = (entryData: Omit<MilkCollectionEntry, 'id'>) => {
    if (selectedEntry) {
      // Edit
      setEntries(entries.map((e) => (e.id === selectedEntry.id ? { ...selectedEntry, ...entryData } : e)));
    } else {
      // Add
      const newId = (entries.length > 0 ? Math.max(...entries.map(e => parseInt(e.id, 10))) : 0) + 1;
      const newEntry: MilkCollectionEntry = {
        ...entryData,
        id: newId.toString(),
      };
      setEntries([newEntry, ...entries].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()));
    }
    setIsDialogOpen(false);
    setSelectedEntry(null);
  };
  
  const onEntryDialogOpenChange = (open: boolean) => {
    setIsDialogOpen(open);
    if (!open) {
      setSelectedEntry(null);
    }
  };

  const years = Array.from({ length: 5 }, (_, i) => getYear(new Date()) - i);
  const months = Array.from({ length: 12 }, (_, i) => ({
      name: new Date(0, i).toLocaleString('default', { month: 'long' }),
      value: i
  }));

  const filteredEntries = entries.filter(entry => {
      const entryDate = new Date(entry.date);
      const matchesMonthAndYear = getYear(entryDate) === getYear(selectedDate) && getMonth(entryDate) === getMonth(selectedDate);
      
      if (!matchesMonthAndYear) {
          return false;
      }

      if (typeFilter !== 'All' && entry.type !== typeFilter) {
          return false;
      }

      if (!searchTerm) return true;

      const farmerName = getFarmerName(entry.farmerId).toLowerCase();
      const search = searchTerm.toLowerCase();
      return (
        farmerName.includes(search) ||
        new Date(entry.date).toLocaleDateString().toLowerCase().includes(search) ||
        entry.fat.toString().includes(search)
      )
  });

  return (
    <>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold text-foreground">Milk Collection</h1>
        <Button onClick={handleAdd}>
          <Plus className="mr-2 h-4 w-4" /> Add Entry
        </Button>
      </div>

      <div className="flex items-center gap-4 mb-6">
        <div className="flex items-center gap-2">
            <Select
                value={getYear(selectedDate).toString()}
                onValueChange={(year) => setSelectedDate(prev => setYear(prev, parseInt(year)))}
            >
                <SelectTrigger className="w-[120px]">
                    <SelectValue placeholder="Year" />
                </SelectTrigger>
                <SelectContent>
                    {years.map(year => (
                        <SelectItem key={year} value={year.toString()}>{year}</SelectItem>
                    ))}
                </SelectContent>
            </Select>
            <Select
                value={getMonth(selectedDate).toString()}
                onValueChange={(month) => setSelectedDate(prev => setMonth(prev, parseInt(month)))}
            >
                <SelectTrigger className="w-[150px]">
                    <SelectValue placeholder="Month" />
                </SelectTrigger>
                <SelectContent>
                    {months.map((month) => (
                        <SelectItem key={month.value} value={month.value.toString()}>{month.name}</SelectItem>
                    ))}
                </SelectContent>
            </Select>
            <Select
              value={typeFilter}
              onValueChange={setTypeFilter}
            >
              <SelectTrigger className="w-[150px]">
                  <SelectValue placeholder="Milk Type" />
              </SelectTrigger>
              <SelectContent>
                  <SelectItem value="All">All Types</SelectItem>
                  <SelectItem value="Cow">Cow</SelectItem>
                  <SelectItem value="Buffalo">Buffalo</SelectItem>
                  <SelectItem value="Goat">Goat</SelectItem>
                  <SelectItem value="Mixed">Mixed</SelectItem>
              </SelectContent>
            </Select>
        </div>
        <div className="relative flex-1">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            type="search"
            placeholder="Search by farmer, date, or fat"
            className="w-full rounded-full bg-card pl-10"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
      </div>

      <Card className="shadow-sm">
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Date</TableHead>
                <TableHead>Farmer</TableHead>
                <TableHead>Type</TableHead>
                <TableHead>Quantity (L)</TableHead>
                <TableHead>Fat %</TableHead>
                <TableHead>Rate</TableHead>
                <TableHead>Total Amount</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">Action</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredEntries.map((entry) => (
                <TableRow key={entry.id} className="hover:bg-muted/50">
                  <TableCell>{new Date(entry.date).toLocaleDateString()}</TableCell>
                  <TableCell>{getFarmerName(entry.farmerId)}</TableCell>
                  <TableCell>{entry.type}</TableCell>
                  <TableCell>{entry.quantity.toFixed(2)}</TableCell>
                  <TableCell>{entry.fat.toFixed(1)}</TableCell>
                  <TableCell>{entry.rate.toFixed(2)}</TableCell>
                  <TableCell>₹{entry.total.toFixed(2)}</TableCell>
                  <TableCell>
                    <Badge
                      variant={entry.status === "Paid" ? "default" : "destructive"}
                      className={
                        entry.status === "Paid"
                          ? "bg-green-100 text-green-800 dark:bg-green-900/50 dark:text-green-400 border-green-200 dark:border-green-800"
                          : "bg-red-100 text-red-800 dark:bg-red-900/50 dark:text-red-400 border-red-200 dark:border-red-800"
                      }
                    >
                      {entry.status}
                    </Badge>
                  </TableCell>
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
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      <MilkEntryDialog
        isOpen={isDialogOpen}
        onOpenChange={onEntryDialogOpenChange}
        onSave={handleSave}
        entry={selectedEntry}
        farmers={farmers}
      />
      <DeleteMilkEntryDialog
        isOpen={isDeleteDialogOpen}
        onOpenChange={setIsDeleteDialogOpen}
        onConfirm={confirmDelete}
      />
    </>
  );
}
