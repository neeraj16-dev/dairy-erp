"use client";

import { API_BASE_URL } from "@/lib/api";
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

const currentMonth = new Date().getMonth();
const currentYear = new Date().getFullYear();


export default function MilkCollectionPage() {
  const [farmers, setFarmers] = useState<{ id: number; name: string; farmerCode: string }[]>([]);
  const [entries, setEntries] = useState<MilkCollectionEntry[]>([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [debouncedSearchTerm, setDebouncedSearchTerm] = useState("");
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false);
  const [selectedEntry, setSelectedEntry] = useState<MilkCollectionEntry | null>(null);
  
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [typeFilter, setTypeFilter] = useState("All");

  // Pagination State
  const [currentPage, setCurrentPage] = useState(0);
  const [totalPages, setTotalPages] = useState(1);
  const [isFirstPage, setIsFirstPage] = useState(true);
  const [isLastPage, setIsLastPage] = useState(true);

  React.useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearchTerm(searchTerm);
      setCurrentPage(0); // Reset to first page on search
    }, 500);

    return () => clearTimeout(timer);
  }, [searchTerm]);

  React.useEffect(() => {
    const token = localStorage.getItem("token");
    fetch(`${API_BASE_URL}/api/farmers/dropdown`, {
      headers: {
        Authorization: `Bearer ${token}`
      }
    })
      .then(res => res.json())
      .then(data => setFarmers(data))
      .catch(console.error);
  }, []);

  const fetchEntries = async () => {
    try {
      const year = getYear(selectedDate);
      const month = getMonth(selectedDate) + 1; // 1-indexed
      const typeParam = typeFilter !== "All" ? `&type=${typeFilter.toUpperCase()}` : "";
      const searchParam = debouncedSearchTerm ? `&search=${encodeURIComponent(debouncedSearchTerm)}` : "";
      
      const token = localStorage.getItem("token");
      const res = await fetch(`${API_BASE_URL}/api/milk-collection?page=${currentPage}&size=10&year=${year}&month=${month}${typeParam}${searchParam}`, {
        headers: {
          Authorization: `Bearer ${token}`
        }
      });
      if (res.ok) {
        const data = await res.json();
        setEntries(data.content);
        setTotalPages(data.totalPages);
        setIsFirstPage(data.first);
        setIsLastPage(data.last);
      }
    } catch (error) {
       console.error(error);
    }
  };

  React.useEffect(() => {
    fetchEntries();
  }, [selectedDate, typeFilter, currentPage, debouncedSearchTerm]);

  const getFarmerName = (farmerCode: string) => {
    return farmers.find(f => f.farmerCode === farmerCode)?.name || farmerCode;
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

  const confirmDelete = async () => {
    if (selectedEntry) {
      try {
        const token = localStorage.getItem("token");
        await fetch(`${API_BASE_URL}/api/milk-collection/${selectedEntry.id}`, { 
          method: 'DELETE',
          headers: {
            Authorization: `Bearer ${token}`
          }
        });
        setIsDeleteDialogOpen(false);
        setSelectedEntry(null);
        fetchEntries();
      } catch (e) { console.error(e) }
    }
  };

  const handleSave = async (entryData: any) => {
    try {
      const url = selectedEntry 
        ? `${API_BASE_URL}/api/milk-collection/${selectedEntry.id}`
        : `${API_BASE_URL}/api/milk-collection`;
      const method = selectedEntry ? 'PUT' : 'POST';
      
      const payload = { ...entryData };
      if (selectedEntry) {
         payload.id = selectedEntry.id;
      }
      
      const token = localStorage.getItem("token");
      await fetch(url, {
        method,
        headers: { 
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify(payload)
      });
      setIsDialogOpen(false);
      setSelectedEntry(null);
      fetchEntries();
    } catch (e) {
      console.error(e);
    }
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
      if (!debouncedSearchTerm) return true;
      const farmerName = (entry.farmerName || entry.farmerCode).toLowerCase();
      const search = debouncedSearchTerm.toLowerCase();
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
                  <TableCell>{entry.farmerName || getFarmerName(entry.farmerCode)}</TableCell>
                  <TableCell>{entry.type}</TableCell>
                  <TableCell>{entry.quantity.toFixed(2)}</TableCell>
                  <TableCell>{entry.fat.toFixed(1)}</TableCell>
                  <TableCell>{entry.rate.toFixed(2)}</TableCell>
                  <TableCell>₹{entry.totalAmount.toFixed(2)}</TableCell>
                  <TableCell>
                    <Badge
                      variant={entry.status === "PAID" ? "default" : "destructive"}
                      className={
                        entry.status === "PAID"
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

      <div className="flex items-center justify-between mt-4">
        <div className="text-sm text-muted-foreground">
          Page {currentPage + 1} of {totalPages === 0 ? 1 : totalPages}
        </div>
        <div className="space-x-2">
          <Button
            variant="outline"
            size="sm"
            onClick={() => setCurrentPage((p) => Math.max(0, p - 1))}
            disabled={isFirstPage}
          >
            Previous
          </Button>
          <Button
            variant="outline"
            size="sm"
            onClick={() => setCurrentPage((p) => Math.min(totalPages - 1, p + 1))}
            disabled={isLastPage || totalPages === 0}
          >
            Next
          </Button>
        </div>
      </div>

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
