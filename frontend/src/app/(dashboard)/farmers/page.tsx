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

import { FarmerDialog } from "@/components/app/farmer-dialog";
import { DeleteFarmerDialog } from "@/components/app/delete-farmer-dialog";
import type { Farmer } from "@/lib/types";

// Mock Data
const initialFarmers: Farmer[] = [
  { id: '1', code: "F001", name: "Sunil Kumar", village: "Rampur", phone: "9876543210", status: "Active", joinDate: "2023-01-15", address: "123 Main St, Rampur" },
  { id: '2', code: "F002", name: "Anita Desai", village: "Sitapur", phone: "9876543211", status: "Active", joinDate: "2023-02-20", address: "456 Oak Ave, Sitapur" },
  { id: '3', code: "F003", name: "Rajesh Singh", village: "Govindpur", phone: "9876543212", status: "Inactive", joinDate: "2023-03-10", address: "789 Pine Ln, Govindpur" },
  { id: '4', code: "F004", name: "Priya Sharma", village: "Rampur", phone: "9876543213", status: "Active", joinDate: "2023-04-05", address: "101 Maple Dr, Rampur" },
  { id: '5', code: "F005", name: "Amit Patel", village: "Alipur", phone: "9876543214", status: "Active", joinDate: "2023-05-12", address: "212 Birch Rd, Alipur" },
  { id: '6', code: "F006", name: "Meena Kumari", village: "Sitapur", phone: "9876543215", status: "Inactive", joinDate: "2023-06-18", address: "321 Cedar Blvd, Sitapur" },
];

export default function FarmersPage() {
  const [farmers, setFarmers] = useState(initialFarmers);
  const [searchTerm, setSearchTerm] = useState("");
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false);
  const [selectedFarmer, setSelectedFarmer] = useState<Farmer | null>(null);

  const handleAdd = () => {
    setSelectedFarmer(null);
    setIsDialogOpen(true);
  };

  const handleEdit = (farmer: Farmer) => {
    setSelectedFarmer(farmer);
    setIsDialogOpen(true);
  };

  const handleDelete = (farmer: Farmer) => {
    setSelectedFarmer(farmer);
    setIsDeleteDialogOpen(true);
  };

  const confirmDelete = () => {
    if (selectedFarmer) {
      setFarmers(farmers.filter((f) => f.id !== selectedFarmer.id));
      setIsDeleteDialogOpen(false);
      setSelectedFarmer(null);
    }
  };

  const handleSave = (farmerData: Omit<Farmer, 'id' | 'code'>) => {
    if (selectedFarmer) {
      // Edit
      setFarmers(farmers.map((f) => (f.id === selectedFarmer.id ? { ...selectedFarmer, ...farmerData } : f)));
    } else {
      // Add
      const newId = (farmers.length > 0 ? Math.max(...farmers.map(f => parseInt(f.id, 10))) : 0) + 1;
      const newFarmer: Farmer = {
        ...farmerData,
        id: newId.toString(),
        code: `F${(newId).toString().padStart(3, '0')}`
      };
      setFarmers([...farmers, newFarmer]);
    }
    setIsDialogOpen(false);
    setSelectedFarmer(null);
  };

  const onFarmerDialogOpenChange = (open: boolean) => {
    setIsDialogOpen(open);
    if (!open) {
      setSelectedFarmer(null);
    }
  };

  const filteredFarmers = farmers.filter(
    (farmer) =>
      farmer.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      farmer.code.toLowerCase().includes(searchTerm.toLowerCase()) ||
      farmer.village.toLowerCase().includes(searchTerm.toLowerCase()) ||
      farmer.phone.includes(searchTerm)
  );

  return (
    <>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold text-foreground">Farmers</h1>
        <Button onClick={handleAdd}>
          <Plus className="mr-2 h-4 w-4" /> Add Farmer
        </Button>
      </div>

      <div className="mb-6">
        <div className="relative">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            type="search"
            placeholder="Search farmers by name, code, village, or phone"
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
                <TableHead>Farmer Code</TableHead>
                <TableHead>Name</TableHead>
                <TableHead>Village</TableHead>
                <TableHead>Phone</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">Action</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredFarmers.map((farmer) => (
                <TableRow key={farmer.id} className="hover:bg-muted/50">
                  <TableCell className="font-medium">{farmer.code}</TableCell>
                  <TableCell>{farmer.name}</TableCell>
                  <TableCell>{farmer.village}</TableCell>
                  <TableCell>{farmer.phone}</TableCell>
                  <TableCell>
                    <Badge
                      variant={farmer.status === "Active" ? "default" : "destructive"}
                      className={
                        farmer.status === "Active"
                          ? "bg-success/20 text-success border-success/20 hover:bg-success/30"
                          : "bg-destructive/20 text-destructive border-destructive/20 hover:bg-destructive/30"
                      }
                    >
                      {farmer.status}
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
                        <DropdownMenuItem onClick={() => handleEdit(farmer)}>
                          <Pencil className="mr-2 h-4 w-4" />
                          Edit
                        </DropdownMenuItem>
                        <DropdownMenuItem
                          onClick={() => handleDelete(farmer)}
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

      <FarmerDialog
        isOpen={isDialogOpen}
        onOpenChange={onFarmerDialogOpenChange}
        onSave={handleSave}
        farmer={selectedFarmer}
      />
      <DeleteFarmerDialog
        isOpen={isDeleteDialogOpen}
        onOpenChange={setIsDeleteDialogOpen}
        onConfirm={confirmDelete}
      />
    </>
  );
}
