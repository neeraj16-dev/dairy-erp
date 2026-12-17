"use client";

import { API_BASE_URL } from "@/lib/api";
import React, { useState, useEffect } from "react";
import { Plus, MoreHorizontal, Pencil, Trash2, Package } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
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
import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
    DialogFooter,
    DialogClose,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";

interface ProductType {
    id: number;
    name: string;
    unit: string;
}

interface ProductSummary {
    productId: number;
    productName: string;
    quantity: number;
}

export default function ProductTypePage() {
    const { toast } = useToast();
    const [productTypes, setProductTypes] = useState<ProductType[]>([]);
    const [summaries, setSummaries] = useState<ProductSummary[]>([]);
    const [isDialogOpen, setIsDialogOpen] = useState(false);
    const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false);
    const [selectedType, setSelectedType] = useState<ProductType | null>(null);
    const [formData, setFormData] = useState({ name: "", unit: "" });

    const fetchProductTypes = async () => {
        try {
            const token = localStorage.getItem("token");
            const res = await fetch(`${API_BASE_URL}/api/product-types`, {
                headers: {
                    Authorization: `Bearer ${token}`,
                },
            });
            if (res.ok) {
                const data = await res.json();
                setProductTypes(data);
            } else {
                console.error("Failed to fetch product types");
            }
        } catch (error) {
            console.error("Error fetching product types:", error);
        }
    };

    const fetchSummaries = async () => {
        try {
            const token = localStorage.getItem("token");
            const res = await fetch(`${API_BASE_URL}/api/product-transactions/summary`, {
                headers: {
                    Authorization: `Bearer ${token}`,
                },
            });
            if (res.ok) {
                const data = await res.json();
                setSummaries(data);
            } else {
                console.error("Failed to fetch product summaries");
            }
        } catch (error) {
            console.error("Error fetching product summaries:", error);
        }
    };

    useEffect(() => {
        fetchProductTypes();
        fetchSummaries();
    }, []);

    const handleAdd = () => {
        setSelectedType(null);
        setFormData({ name: "", unit: "" });
        setIsDialogOpen(true);
    };

    const handleEdit = (type: ProductType) => {
        setSelectedType(type);
        setFormData({ name: type.name, unit: type.unit });
        setIsDialogOpen(true);
    };

    const handleDelete = (type: ProductType) => {
        setSelectedType(type);
        setIsDeleteDialogOpen(true);
    };

    const handleSave = async () => {
        if (!formData.name || !formData.unit) {
            toast({
                title: "Error",
                description: "Name and unit are required.",
                variant: "destructive",
            });
            return;
        }

        try {
            const token = localStorage.getItem("token");
            const url = selectedType
                ? `${API_BASE_URL}/api/product-types/${selectedType.id}`
                : `${API_BASE_URL}/api/product-types`;
            const method = selectedType ? "PUT" : "POST";

            const res = await fetch(url, {
                method,
                headers: {
                    "Content-Type": "application/json",
                    Authorization: `Bearer ${token}`,
                },
                body: JSON.stringify(formData),
            });

            if (res.ok) {
                toast({
                    title: "Success",
                    description: `Product type ${selectedType ? "updated" : "added"} successfully.`,
                });
                fetchProductTypes();
                setIsDialogOpen(false);
            } else {
                toast({
                    title: "Error",
                    description: `Failed to ${selectedType ? "update" : "add"} product type.`,
                    variant: "destructive",
                });
            }
        } catch (error) {
            console.error("Save error:", error);
            toast({
                title: "Error",
                description: "An unexpected error occurred.",
                variant: "destructive",
            });
        }
    };

    const confirmDelete = async () => {
        if (!selectedType) return;

        try {
            const token = localStorage.getItem("token");
            const res = await fetch(`${API_BASE_URL}/api/product-types/${selectedType.id}`, {
                method: "DELETE",
                headers: {
                    Authorization: `Bearer ${token}`,
                },
            });

            if (res.ok) {
                toast({
                    title: "Success",
                    description: "Product type deleted successfully.",
                });
                setProductTypes((prev) => prev.filter((t) => t.id !== selectedType.id));
                setIsDeleteDialogOpen(false);
            } else {
                toast({
                    title: "Error",
                    description: "Failed to delete product type.",
                    variant: "destructive",
                });
            }
        } catch (error) {
            console.error("Delete error:", error);
            toast({
                title: "Error",
                description: "An unexpected error occurred.",
                variant: "destructive",
            });
        }
    };

    return (
        <>
            <div className="flex justify-between items-center mb-6">
                <h1 className="text-3xl font-bold text-foreground">Product Types</h1>
                <Button onClick={handleAdd}>
                    <Plus className="mr-2 h-4 w-4" /> Add Product Type
                </Button>
            </div>

            {summaries.length > 0 && (
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 mb-6">
                    {summaries.map((summary) => (
                        <Card key={summary.productId} className="shadow-sm">
                            <CardContent className="p-4 flex items-center justify-between">
                                <div>
                                    <p className="text-sm font-medium text-muted-foreground mb-1">{summary.productName}</p>
                                    <h3 className="text-2xl font-bold">{summary.quantity}</h3>
                                </div>
                                <div className="h-10 w-10 bg-primary/10 rounded-full flex items-center justify-center text-primary">
                                    <Package className="h-5 w-5" />
                                </div>
                            </CardContent>
                        </Card>
                    ))}
                </div>
            )}

            <Card className="shadow-sm">
                <CardContent className="p-0">
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead className="w-[100px] text-center">Srno.</TableHead>
                                <TableHead>Product Name</TableHead>
                                <TableHead>Unit</TableHead>
                                <TableHead className="text-right">Action</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {productTypes.length === 0 ? (
                                <TableRow>
                                    <TableCell colSpan={4} className="text-center py-6 text-muted-foreground">
                                        No product types found.
                                    </TableCell>
                                </TableRow>
                            ) : (
                                productTypes.map((type, index) => (
                                    <TableRow key={type.id} className="hover:bg-muted/50">
                                        <TableCell className="font-medium text-center">{index + 1}</TableCell>
                                        <TableCell>{type.name}</TableCell>
                                        <TableCell>{type.unit}</TableCell>
                                        <TableCell className="text-right">
                                            <DropdownMenu modal={false}>
                                                <DropdownMenuTrigger asChild>
                                                    <Button variant="ghost" className="h-8 w-8 p-0">
                                                        <span className="sr-only">Open menu</span>
                                                        <MoreHorizontal className="h-4 w-4" />
                                                    </Button>
                                                </DropdownMenuTrigger>
                                                <DropdownMenuContent align="end">
                                                    <DropdownMenuItem onClick={() => handleEdit(type)}>
                                                        <Pencil className="mr-2 h-4 w-4" />
                                                        Edit
                                                    </DropdownMenuItem>
                                                    <DropdownMenuItem onClick={() => handleDelete(type)} className="text-destructive focus:text-destructive-foreground focus:bg-destructive">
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

            <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
                <DialogContent className="sm:max-w-[425px]">
                    <DialogHeader>
                        <DialogTitle>{selectedType ? "Edit Product Type" : "Add Product Type"}</DialogTitle>
                    </DialogHeader>
                    <div className="grid gap-4 py-4">
                        <div className="grid grid-cols-4 items-center gap-4">
                            <Label htmlFor="name" className="text-right">
                                Name
                            </Label>
                            <Input
                                id="name"
                                value={formData.name}
                                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                className="col-span-3"
                                placeholder="e.g. Milk 500ml"
                            />
                        </div>
                        <div className="grid grid-cols-4 items-center gap-4">
                            <Label htmlFor="unit" className="text-right">
                                Unit
                            </Label>
                            <Input
                                id="unit"
                                value={formData.unit}
                                onChange={(e) => setFormData({ ...formData, unit: e.target.value })}
                                className="col-span-3"
                                placeholder="e.g. packet or g"
                            />
                        </div>
                    </div>
                    <DialogFooter>
                        <DialogClose asChild>
                            <Button type="button" variant="outline">
                                Cancel
                            </Button>
                        </DialogClose>
                        <Button type="button" onClick={handleSave}>Save</Button>
                    </DialogFooter>
                </DialogContent>
            </Dialog>

            <Dialog open={isDeleteDialogOpen} onOpenChange={setIsDeleteDialogOpen}>
                <DialogContent className="sm:max-w-[425px]">
                    <DialogHeader>
                        <DialogTitle>Confirm Deletion</DialogTitle>
                    </DialogHeader>
                    <div className="py-4">
                        <p className="text-sm text-muted-foreground">
                            Are you sure you want to delete <span className="font-semibold text-foreground">{selectedType?.name}</span>? This action cannot be undone.
                        </p>
                    </div>
                    <DialogFooter>
                        <DialogClose asChild>
                            <Button type="button" variant="outline">
                                Cancel
                            </Button>
                        </DialogClose>
                        <Button type="button" variant="destructive" onClick={confirmDelete}>
                            Delete
                        </Button>
                    </DialogFooter>
                </DialogContent>
            </Dialog>
        </>
    );
}
