"use client";

import React, { useState } from "react";
import { Plus, MoreHorizontal, Pencil, Trash2, Search } from "lucide-react";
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

import { ProductStockDialog } from "@/components/app/product-stock-dialog";
import { DeleteProductStockDialog } from "@/components/app/delete-product-stock-dialog";
import type { ProductStockEntry } from "@/lib/types";

// Mock Data
const initialStock: ProductStockEntry[] = [
  { id: '1', productName: 'Milk Packet', quantity: 200, lastUpdated: new Date().toISOString().split('T')[0], milkTypeUsed: 'Cow', milkQuantityUsed: 100 },
  { id: '2', productName: 'Curd', quantity: 50, lastUpdated: new Date().toISOString().split('T')[0], milkTypeUsed: 'Buffalo', milkQuantityUsed: 75 },
  { id: '3', productName: 'Paneer', quantity: 20, lastUpdated: '2024-05-19', milkTypeUsed: 'Cow', milkQuantityUsed: 120 },
  { id: '4', productName: 'Ghee', quantity: 30, lastUpdated: '2024-05-18', milkTypeUsed: 'Mixed', milkQuantityUsed: 300 },
  { id: '5', productName: 'Butter', quantity: 40, lastUpdated: '2024-05-19', milkTypeUsed: 'Cow', milkQuantityUsed: 160 },
];

export function ProductStockTable() {
  const getCurrentMonthStr = () => (new Date().getMonth() + 1).toString();
  const getCurrentYearStr = () => new Date().getFullYear().toString();

  const [stock, setStock] = useState(initialStock);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false);
  const [selectedEntry, setSelectedEntry] = useState<ProductStockEntry | null>(null);

  const [searchQuery, setSearchQuery] = useState("");
  const [selectedMonth, setSelectedMonth] = useState<string>(getCurrentMonthStr());
  const [selectedYear, setSelectedYear] = useState<string>(getCurrentYearStr());

  const handleAdd = () => {
    setSelectedEntry(null);
    setIsDialogOpen(true);
  };

  const handleEdit = (entry: ProductStockEntry) => {
    setSelectedEntry(entry);
    setIsDialogOpen(true);
  };

  const handleDelete = (entry: ProductStockEntry) => {
    setSelectedEntry(entry);
    setIsDeleteDialogOpen(true);
  };

  const confirmDelete = () => {
    if (selectedEntry) {
      setStock(stock.filter((e) => e.id !== selectedEntry.id));
      setIsDeleteDialogOpen(false);
      setSelectedEntry(null);
    }
  };

  const handleSave = (data: Omit<ProductStockEntry, 'id'>) => {
    if (selectedEntry) {
      // Edit
      setStock(stock.map((s) => (s.id === selectedEntry.id ? { ...selectedEntry, ...data } : s)));
    } else {
      // Add
      const newId = (stock.length > 0 ? Math.max(...stock.map(s => parseInt(s.id))) : 0) + 1;
      const newEntry: ProductStockEntry = {
        id: newId.toString(),
        ...data,
      };
      setStock([newEntry, ...stock].sort((a, b) => new Date(b.lastUpdated).getTime() - new Date(a.lastUpdated).getTime()));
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

  const filteredStock = stock.filter((entry) => {
    const matchesSearch = entry.productName.toLowerCase().includes(searchQuery.toLowerCase());

    const entryDate = new Date(entry.lastUpdated);
    const entryMonth = (entryDate.getMonth() + 1).toString();
    const entryYear = entryDate.getFullYear().toString();

    const matchesMonth = selectedMonth === "all" || entryMonth === selectedMonth;
    const matchesYear = selectedYear === "all" || entryYear === selectedYear;

    return matchesSearch && matchesMonth && matchesYear;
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
        </div>

        <div className="relative flex-1">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
          <Input
            type="search"
            placeholder="Search by product name..."
            className="pl-11 bg-white rounded-full shadow-sm h-11 transition-all duration-300 focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
      </div>

      <Card className="shadow-sm">
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle>Product Stock</CardTitle>
          <Button onClick={handleAdd}>
            <Plus className="mr-2 h-4 w-4" /> Add Product Stock
          </Button>
        </CardHeader>
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Product Name</TableHead>
                <TableHead>Quantity</TableHead>
                <TableHead>Last Updated</TableHead>
                <TableHead className="text-right">Action</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredStock.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={4} className="h-24 text-center">
                    No results.
                  </TableCell>
                </TableRow>
              ) : (
                filteredStock.map((entry) => (
                  <TableRow key={entry.id} className="hover:bg-muted/50">
                    <TableCell className="font-medium">{entry.productName}</TableCell>
                    <TableCell>{entry.quantity} {entry.productName === 'Milk Packet' ? 'packets' : 'kg'}</TableCell>
                    <TableCell>{new Date(entry.lastUpdated).toLocaleDateString()}</TableCell>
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

      <ProductStockDialog
        isOpen={isDialogOpen}
        onOpenChange={onDialogOpenChange}
        onSave={handleSave}
        entry={selectedEntry}
      />
      <DeleteProductStockDialog
        isOpen={isDeleteDialogOpen}
        onOpenChange={setIsDeleteDialogOpen}
        onConfirm={confirmDelete}
      />
    </div>
  );
}
