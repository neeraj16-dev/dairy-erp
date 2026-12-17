"use client";

import { API_BASE_URL } from "@/lib/api";
import React, { useState, useEffect } from "react";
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
import { useToast } from "@/hooks/use-toast";

export default function FarmersPage() {
  const { toast } = useToast();
  const [farmers, setFarmers] = useState<Farmer[]>([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [currentPage, setCurrentPage] = useState(0);
  const [totalPages, setTotalPages] = useState(1);
  const [totalElements, setTotalElements] = useState(0);

  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false);
  const [selectedFarmer, setSelectedFarmer] = useState<Farmer | null>(null);

  const fetchFarmers = async () => {
    try {
      const token = localStorage.getItem("token");
      const url = new URL(`${API_BASE_URL}/api/farmers`);
      url.searchParams.append("page", currentPage.toString());
      url.searchParams.append("size", "10");
      if (searchTerm) {
        url.searchParams.append("search", searchTerm);
      }

      const res = await fetch(url.toString(), {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      if (res.ok) {
        const data = await res.json();
        if (Array.isArray(data)) {
          setFarmers(data);
          setTotalElements(data.length);
          setTotalPages(Math.ceil(data.length / 10));
        } else if (data && Array.isArray(data.content)) {
          setFarmers(data.content);
          setTotalElements(data.totalElements || data.content.length);
          setTotalPages(data.totalPages || Math.ceil((data.totalElements || data.content.length) / 10));
        } else if (data && Array.isArray(data.data)) {
          setFarmers(data.data);
          setTotalElements(data.total || data.data.length);
          setTotalPages(data.last_page || Math.ceil((data.total || data.data.length) / 10));
        }
      }
    } catch (error) {
      console.error("Failed to fetch farmers:", error);
    }
  };

  useEffect(() => {
    setCurrentPage(0);
  }, [searchTerm]);

  useEffect(() => {
    const delayDebounceFn = setTimeout(() => {
      fetchFarmers();
    }, 300);
    return () => clearTimeout(delayDebounceFn);
  }, [searchTerm, currentPage]);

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

  const confirmDelete = async () => {
    if (selectedFarmer) {
      try {
        const token = localStorage.getItem("token");
        const res = await fetch(`${API_BASE_URL}/api/farmers/${selectedFarmer.id}`, {
          method: "DELETE",
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });
        if (res.ok) {
          setFarmers(farmers.filter((f) => f.id !== selectedFarmer.id));
          setIsDeleteDialogOpen(false);
          setSelectedFarmer(null);
          toast({
            title: "Success",
            description: "Farmer deleted successfully.",
          });
        } else {
          const errorData = await res.json().catch(() => null);
          toast({
            title: "Error",
            description: errorData?.message || "Failed to delete farmer.",
            variant: "destructive",
          });
        }
      } catch (error: any) {
        console.error("Failed to delete farmer:", error);
        toast({
          title: "Error",
          description: error.message || "An unexpected error occurred",
          variant: "destructive",
        });
      }
    }
  };

  const handleSave = async (farmerData: Omit<Farmer, 'id' | 'farmerCode'>) => {
    try {
      const token = localStorage.getItem("token");
      const url = selectedFarmer
        ? `${API_BASE_URL}/api/farmers/${selectedFarmer.id}`
        : `${API_BASE_URL}/api/farmers`;

      const res = await fetch(url, {
        method: selectedFarmer ? "PUT" : "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(farmerData),
      });

      if (res.ok) {
        fetchFarmers(); // Refresh to get updated data
        setIsDialogOpen(false);
        setSelectedFarmer(null);
        toast({
          title: "Success",
          description: `Farmer ${selectedFarmer ? 'updated' : 'added'} successfully.`,
        });
      } else {
        const errorData = await res.json().catch(() => null);
        toast({
          title: "Error",
          description: errorData?.message || `Failed to ${selectedFarmer ? 'update' : 'add'} farmer. Status: ${res.status}`,
          variant: "destructive",
        });
      }
    } catch (error: any) {
      console.error("Failed to save farmer:", error);
      toast({
        title: "Error",
        description: error.message || "An unexpected error occurred",
        variant: "destructive",
      });
    }
  };

  const onFarmerDialogOpenChange = (open: boolean) => {
    setIsDialogOpen(open);
    if (!open) {
      setSelectedFarmer(null);
    }
  };

  const filteredFarmers = farmers;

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
                  <TableCell className="font-medium">{farmer.farmerCode}</TableCell>
                  <TableCell>{farmer.name}</TableCell>
                  <TableCell>{farmer.village}</TableCell>
                  <TableCell>{farmer.phone}</TableCell>
                  <TableCell>
                    <Badge
                      variant={farmer.status === "ACTIVE" ? "default" : "destructive"}
                      className={
                        farmer.status === "ACTIVE"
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

      {totalElements > 10 && (
        <div className="flex items-center justify-between mt-4">
          <p className="text-sm text-muted-foreground">
            Showing {currentPage * 10 + 1} to {Math.min((currentPage + 1) * 10, totalElements)} of {totalElements} entries
          </p>
          <div className="flex items-center space-x-2">
            <Button
              variant="outline"
              size="sm"
              onClick={() => setCurrentPage((p) => Math.max(0, p - 1))}
              disabled={currentPage === 0}
            >
              Previous
            </Button>
            <div className="text-sm font-medium">
              Page {currentPage + 1} of {totalPages}
            </div>
            <Button
              variant="outline"
              size="sm"
              onClick={() => setCurrentPage((p) => Math.min(totalPages - 1, p + 1))}
              disabled={currentPage >= totalPages - 1}
            >
              Next
            </Button>
          </div>
        </div>
      )}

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
