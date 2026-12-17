"use client";

import { API_BASE_URL } from "@/lib/api";
import React, { useState } from "react";
import { Plus, Pencil, Trash2, Image as ImageIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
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
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";

interface PackagedType {
    id: number;
    imageUrl: string;
    name: string;
    price: number;
    productId: number;
    productName: string;
    shelfLifeDays: number;
    unitSize: number;
    milkType?: string;
    imageError?: boolean;
}

export default function PackagedTypePage() {
    const { toast } = useToast();
    const [items, setItems] = useState<PackagedType[]>([]);
    const [productTypes, setProductTypes] = useState<{id: number, name: string, unit: string}[]>([]);
    const [milkTypes, setMilkTypes] = useState<{type: string, unit: string}[]>([]);
    
    // Modal states
    const [isDialogOpen, setIsDialogOpen] = useState(false);
    const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false);
    const [selectedItem, setSelectedItem] = useState<PackagedType | null>(null);
    
    // Form state
    const [formData, setFormData] = useState({
        name: "",
        price: "",
        productId: "",
        productName: "",
        shelfLifeDays: "",
        unitSize: "",
        imageUrl: "",
        milkType: "",
    });

    const fetchData = async () => {
        try {
            const token = localStorage.getItem("token");
            const res = await fetch(`${API_BASE_URL}/api/packaged/type`, {
                headers: { Authorization: `Bearer ${token}` }
            });
            if (res.ok) {
                const data = await res.json();
                setItems(data);
            } else {
                console.error("Failed to fetch data");
                setItems([]);
            }
        } catch (error) {
            console.error("Error fetching packaged types:", error);
        }
    };

    const fetchProductTypes = async () => {
        try {
            const token = localStorage.getItem("token");
            const res = await fetch(`${API_BASE_URL}/api/product-types`, {
                headers: { Authorization: `Bearer ${token}` }
            });
            if (res.ok) {
                const data = await res.json();
                setProductTypes(data);
            }
        } catch (error) {
            console.error("Error fetching product types:", error);
        }
    };

    const fetchMilkTypesList = async () => {
        try {
            const token = localStorage.getItem("token");
            const res = await fetch(`${API_BASE_URL}/api/milk-types`, {
                headers: { Authorization: `Bearer ${token}` }
            });
            if (res.ok) {
                const data = await res.json();
                setMilkTypes(data);
            }
        } catch (error) {
            console.error("Error fetching milk types:", error);
        }
    };

    React.useEffect(() => {
        fetchData();
        fetchProductTypes();
        fetchMilkTypesList();
    }, []);

    const handleAdd = () => {
        setSelectedItem(null);
        setFormData({
            name: "",
            price: "",
            productId: "",
            productName: "",
            shelfLifeDays: "",
            unitSize: "",
            imageUrl: "",
            milkType: "",
        });
        setIsDialogOpen(true);
    };

    const handleEdit = (item: PackagedType) => {
        setSelectedItem(item);
        setFormData({
            name: item.name,
            price: item.price.toString(),
            productId: item.productId.toString(),
            productName: item.productName,
            shelfLifeDays: item.shelfLifeDays.toString(),
            unitSize: item.unitSize.toString(),
            imageUrl: item.imageUrl || "",
            milkType: item.milkType || "",
        });
        setIsDialogOpen(true);
    };

    const handleDelete = (item: PackagedType) => {
        setSelectedItem(item);
        setIsDeleteDialogOpen(true);
    };

    const handleSave = async () => {
        if (!formData.name || !formData.price) {
            toast({
                title: "Validation Error",
                description: "Name and price are required.",
                variant: "destructive",
            });
            return;
        }

        const payload: any = {
            productId: parseInt(formData.productId) || 0,
            name: formData.name,
            unitSize: parseFloat(formData.unitSize) || 0,
            price: parseFloat(formData.price) || 0,
            shelfLifeDays: parseInt(formData.shelfLifeDays) || 0,
            imageUrl: formData.imageUrl || ""
        };

        if (formData.productId === "1") {
            if (!formData.milkType) {
                toast({
                    title: "Validation Error",
                    description: "Milk Type is required.",
                    variant: "destructive",
                });
                return;
            }
            payload.milkType = formData.milkType;
        }

        try {
            const token = localStorage.getItem("token");
            const url = selectedItem 
                ? `${API_BASE_URL}/api/packaged/type/${selectedItem.id}` 
                : `${API_BASE_URL}/api/packaged/type`;
            
            const res = await fetch(url, {
                method: selectedItem ? "PUT" : "POST",
                headers: {
                    "Content-Type": "application/json",
                    Authorization: `Bearer ${token}`,
                },
                body: JSON.stringify(payload),
            });

            if (res.ok) {
                toast({ title: "Success", description: `Packaged type ${selectedItem ? "updated" : "added"} successfully.` });
                fetchData();
                setIsDialogOpen(false);
            } else {
                toast({ title: "Error", description: `Failed to ${selectedItem ? "update" : "add"} packaged type.`, variant: "destructive" });
            }
        } catch (error) {
            console.error("Save error:", error);
            toast({ title: "Error", description: "An unexpected error occurred.", variant: "destructive" });
        }
    };

    const confirmDelete = async () => {
        if (!selectedItem) return;
        try {
            const token = localStorage.getItem("token");
            const res = await fetch(`${API_BASE_URL}/api/packaged/type/${selectedItem.id}`, {
                method: "DELETE",
                headers: { Authorization: `Bearer ${token}` }
            });

            if (res.ok) {
                toast({ title: "Success", description: "Packaged type deleted successfully." });
                fetchData();
                setIsDeleteDialogOpen(false);
            } else {
                toast({ title: "Error", description: "Failed to delete packaged type.", variant: "destructive" });
            }
        } catch (error) {
            console.error("Delete error:", error);
            toast({ title: "Error", description: "An unexpected error occurred.", variant: "destructive" });
        }
    };

    const handleImageError = (id: number) => {
        setItems(items.map(item => item.id === id ? { ...item, imageError: true } : item));
    };

    return (
        <div className="space-y-6">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <div>
                    <h1 className="text-3xl font-bold text-foreground">Packaged Product Types</h1>
                    <p className="text-muted-foreground mt-1 text-sm">Manage packaging variants for your products</p>
                </div>
                <Button 
                    onClick={handleAdd} 
                    size="lg" 
                    className="rounded-full shadow-sm transition-all duration-300 hover:shadow-md hover:-translate-y-1 hover:bg-primary/90"
                >
                    <Plus className="mr-2 h-5 w-5" /> Add Packaged Product Type
                </Button>
            </div>

            <div className="flex flex-col gap-4 mt-8">
                {items.length === 0 ? (
                    <div className="text-center py-12 text-muted-foreground bg-muted/20 rounded-lg border border-dashed">
                        No packaged types found. Click the button above to add one.
                    </div>
                ) : (
                    items.map(item => (
                        <Card key={item.id} className="overflow-hidden hover:shadow-lg transition-all duration-500 border-border/50 group">
                            <div className="flex flex-col sm:flex-row items-center p-4 sm:p-6 gap-6">
                                {/* Image / Alt Fallback */}
                                <div className="h-32 w-32 rounded-xl bg-muted/50 border flex items-center justify-center overflow-hidden shrink-0 shadow-inner p-2">
                                   {item.imageUrl && !item.imageError ? (
                                       <img 
                                          src={(() => {
                                              let url = item.imageUrl.replace(/\\/g, '/');
                                              if (url.startsWith('public/')) url = '/' + url.substring(7);
                                              else if (url.startsWith('/public/')) url = url.substring(7);
                                              return url;
                                          })()} 
                                          alt={item.name} 
                                          title={item.name}
                                          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110 rounded-lg" 
                                          onError={() => handleImageError(item.id)} 
                                       />
                                   ) : (
                                       <div className="text-center w-full break-words">
                                           <span className="text-xs font-semibold text-muted-foreground px-1 select-none">
                                               {item.name}
                                           </span>
                                       </div>
                                   )}
                                </div>
                                {/* Details */}
                                <div className="flex-1 space-y-2 text-center sm:text-left">
                                    <h3 className="text-2xl font-bold text-foreground">{item.name}</h3>
                                    <p className="text-sm font-medium text-muted-foreground mb-4 opacity-80">{item.productName}</p>
                                    <div className="flex flex-wrap gap-2 justify-center sm:justify-start mt-2">
                                        <Badge variant="secondary" className="px-3 py-1 bg-primary/10 text-primary hover:bg-primary/20 transition-colors cursor-default">
                                            Size: {item.unitSize}g
                                        </Badge>
                                        <Badge variant="outline" className="px-3 py-1 bg-white hover:bg-muted transition-colors cursor-default">
                                            Shelf Life: {item.shelfLifeDays} Days
                                        </Badge>
                                    </div>
                                </div>
                                {/* Price & Actions */}
                                <div className="flex flex-col items-center justify-center gap-4 border-t sm:border-t-0 sm:border-l border-border/50 pt-6 sm:pt-0 sm:pl-8 w-full sm:w-[200px]">
                                    <div className="text-3xl font-black text-primary drop-shadow-sm">₹{item.price.toFixed(2)}</div>
                                    <div className="flex gap-2 w-full">
                                        <Button 
                                            variant="outline" 
                                            className="flex-1 shadow-sm transition-all duration-300 hover:shadow-md hover:-translate-y-0.5 hover:bg-accent hover:text-accent-foreground" 
                                            onClick={() => handleEdit(item)}
                                        >
                                            <Pencil className="h-4 w-4 mr-2" /> Edit
                                        </Button>
                                        <Button 
                                            variant="destructive" 
                                            size="icon" 
                                            className="shadow-sm transition-all duration-300 hover:shadow-md hover:-translate-y-0.5 hover:bg-destructive/90" 
                                            onClick={() => handleDelete(item)}
                                        >
                                            <Trash2 className="h-4 w-4" />
                                        </Button>
                                    </div>
                                </div>
                            </div>
                        </Card>
                    ))
                )}
            </div>

            {/* Form Dialog */}
            <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
                <DialogContent className="sm:max-w-[550px]">
                    <DialogHeader>
                        <DialogTitle>{selectedItem ? "Edit Packaged Type" : "Add Packaged Type"}</DialogTitle>
                    </DialogHeader>
                    <div className="grid grid-cols-2 gap-4 py-4">
                        <div className="space-y-2 col-span-2 sm:col-span-1">
                            <Label htmlFor="name">Name</Label>
                            <Input
                                id="name"
                                value={formData.name}
                                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                placeholder="e.g. Paneer 200g"
                            />
                        </div>
                        <div className="space-y-2 col-span-2 sm:col-span-1">
                            <Label htmlFor="price">Price (₹)</Label>
                            <Input
                                id="price"
                                type="number"
                                value={formData.price}
                                onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                                placeholder="0.00"
                            />
                        </div>
                        
                        <div className="space-y-2 col-span-2">
                            <Label htmlFor="productName">Base Product</Label>
                            <Select 
                                value={formData.productId ? formData.productId.toString() : undefined} 
                                onValueChange={(val) => {
                                    const selectedType = productTypes.find(t => t.id.toString() === val);
                                    setFormData({
                                        ...formData, 
                                        productId: val,
                                        productName: selectedType ? selectedType.name : ""
                                    });
                                }}
                            >
                                <SelectTrigger id="productName">
                                    <SelectValue placeholder="Select a base product" />
                                </SelectTrigger>
                                <SelectContent>
                                    {productTypes.map(type => (
                                        <SelectItem key={type.id} value={type.id.toString()}>
                                            {type.name}
                                        </SelectItem>
                                    ))}
                                </SelectContent>
                            </Select>
                        </div>

                        {formData.productId === "1" && (
                            <div className="space-y-2 col-span-2">
                                <Label htmlFor="milkType">Milk Type</Label>
                                <Select 
                                    value={formData.milkType || undefined} 
                                    onValueChange={(val) => setFormData({ ...formData, milkType: val })}
                                >
                                    <SelectTrigger id="milkType">
                                        <SelectValue placeholder="Select milk type" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        {milkTypes.map(type => (
                                            <SelectItem key={type.type} value={type.type}>
                                                {type.type}
                                            </SelectItem>
                                        ))}
                                    </SelectContent>
                                </Select>
                            </div>
                        )}

                        <div className="space-y-2 col-span-2 sm:col-span-1">
                            <Label htmlFor="unitSize">Unit Size (g/L)</Label>
                            <Input
                                id="unitSize"
                                type="number"
                                value={formData.unitSize}
                                onChange={(e) => setFormData({ ...formData, unitSize: e.target.value })}
                                placeholder="200"
                            />
                        </div>
                        <div className="space-y-2 col-span-2 sm:col-span-1">
                            <Label htmlFor="shelfLifeDays">Shelf Life (Days)</Label>
                            <Input
                                id="shelfLifeDays"
                                type="number"
                                value={formData.shelfLifeDays}
                                onChange={(e) => setFormData({ ...formData, shelfLifeDays: e.target.value })}
                                placeholder="7"
                            />
                        </div>

                        <div className="space-y-2 col-span-2">
                            <Label htmlFor="imageUrl">Image</Label>
                            <div className="flex flex-col gap-2">
                                <Input 
                                    id="imageUrl"
                                    type="file" 
                                    accept="image/*"
                                    className="cursor-pointer file:text-primary file:font-semibold file:bg-primary/10 file:border-0 file:rounded-md file:px-4 file:py-1 file:mr-4 hover:file:bg-primary/20 h-11 py-2"
                                    onChange={(e) => {
                                        if (e.target.files && e.target.files[0]) {
                                            setFormData({ ...formData, imageUrl: "/images/" + e.target.files[0].name });
                                        }
                                    }}
                                />
                                {formData.imageUrl && (
                                    <p className="text-xs text-muted-foreground text-right mt-1">
                                        Database path: <span className="font-mono bg-muted px-1 rounded">{formData.imageUrl}</span>
                                    </p>
                                )}
                            </div>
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

            {/* Delete Dialog */}
            <Dialog open={isDeleteDialogOpen} onOpenChange={setIsDeleteDialogOpen}>
                <DialogContent className="sm:max-w-[425px]">
                    <DialogHeader>
                        <DialogTitle>Confirm Deletion</DialogTitle>
                    </DialogHeader>
                    <div className="py-4">
                        <p className="text-sm text-muted-foreground">
                            Are you sure you want to delete <span className="font-semibold text-foreground">{selectedItem?.name}</span>? This action cannot be undone.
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
        </div>
    );
}
