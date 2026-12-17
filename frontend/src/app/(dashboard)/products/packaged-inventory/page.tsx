"use client";

import { API_BASE_URL } from "@/lib/api";
import React, { useState } from "react";
import { Plus, Minus, Search, Image as ImageIcon, Edit } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table";
import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
    DialogFooter,
    DialogClose,
} from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";

interface PackagedInventory {
    packagedTypeId: number;
    name: string;
    productName: string;
    unitSize: number;
    unit: string;
    price: number;
    availableUnits: number;
    imageUrl: string;
}

export default function PackagedInventoryPage() {
    const { toast } = useToast();
    const getCurrentMonthStr = () => (new Date().getMonth() + 1).toString();
    const getCurrentYearStr = () => new Date().getFullYear().toString();

    const [inventory, setInventory] = useState<PackagedInventory[]>([]);
    
    // Modal States
    const [isAdjustOpen, setIsAdjustOpen] = useState(false);
    const [adjustType, setAdjustType] = useState<"add" | "remove">("add");
    const [selectedItem, setSelectedItem] = useState<{ id: number, name: string } | null>(null);
    const [adjustForm, setAdjustForm] = useState({ quantity: "", reason: "", lotId: "" });
    
    // History Table States
    const [history, setHistory] = useState<any[]>([]);
    const [page, setPage] = useState(0);
    const [totalPages, setTotalPages] = useState(1);
    
    // Filters
    const [historySearch, setHistorySearch] = useState("");
    const [historyYear, setHistoryYear] = useState<string>(getCurrentYearStr());
    const [historyMonth, setHistoryMonth] = useState<string>(getCurrentMonthStr());
    const [historyType, setHistoryType] = useState<string>("ALL");

    const fetchInventory = async () => {
        try {
            const token = localStorage.getItem("token");
            const res = await fetch(`${API_BASE_URL}/api/packaged/inventory/summary`, {
                headers: { Authorization: `Bearer ${token}` }
            });
            if (res.ok) {
                const data = await res.json();
                setInventory(data);
            }
        } catch (error) {
            console.error("Failed to fetch inventory summary", error);
        }
    };

    const fetchTransactions = async () => {
        try {
            const token = localStorage.getItem("token");
            let url = `${API_BASE_URL}/api/packaged/inventory/transactions?page=${page}&size=10&year=${historyYear}&month=${historyMonth}`;
            
            if (historyType !== "ALL") {
                url += `&type=${historyType}`;
            }

            if (historySearch) {
                // Determine if they are searching by name or explicitly by packagedTypeId
                const isNumeric = !isNaN(Number(historySearch)) && historySearch.trim() !== "";
                if (isNumeric) {
                    url += `&packagedTypeId=${historySearch}`;
                } else {
                    url += `&search=${historySearch}`;
                }
            }

            const res = await fetch(url, {
                headers: { Authorization: `Bearer ${token}` }
            });
            if (res.ok) {
                const data = await res.json();
                setHistory(data.content);
                setTotalPages(data.totalPages || 1);
            } else {
                setHistory([]);
            }
        } catch (error) {
            console.error("Failed to fetch transactions", error);
            setHistory([]);
        }
    };

    React.useEffect(() => {
        fetchInventory();
    }, []);

    React.useEffect(() => {
        const timer = setTimeout(() => {
            fetchTransactions();
        }, 300);
        return () => clearTimeout(timer);
    }, [page, historyYear, historyMonth, historyType, historySearch]);

    const handleFilterChange = (setter: any, value: string) => {
        setter(value);
        setPage(0);
    };

    const handleOpenAdjust = (item: PackagedInventory, type: "add" | "remove") => {
        setSelectedItem({ id: item.packagedTypeId, name: item.name });
        setAdjustType(type);
        setAdjustForm({ quantity: "", reason: "", lotId: "" });
        setIsAdjustOpen(true);
    };

    const handleAdjustSubmit = async () => {
        if (!selectedItem) return;
        if (!adjustForm.quantity || isNaN(Number(adjustForm.quantity)) || Number(adjustForm.quantity) <= 0) {
            toast({ title: "Validation Error", description: "Quantity must be a valid positive number.", variant: "destructive" });
            return;
        }

        try {
            const token = localStorage.getItem("token");
            const url = adjustType === "add" 
                ? `${API_BASE_URL}/api/packaged/inventory/add` 
                : `${API_BASE_URL}/api/packaged/inventory/remove`;

            const payload: any = {
                packagedTypeId: selectedItem.id,
                quantity: Number(adjustForm.quantity)
            };

            const itemNameLc = selectedItem.name.toLowerCase();
            if (itemNameLc.includes("cow")) {
                payload.milkType = "COW";
            } else if (itemNameLc.includes("buffalo")) {
                payload.milkType = "BUFFALO";
            }

            if (adjustType === "remove") {
                if (!adjustForm.lotId || !adjustForm.reason) {
                    toast({ title: "Validation Error", description: "Lot ID and Reason are required for removals.", variant: "destructive" });
                    return;
                }
                payload.lotId = adjustForm.lotId;
                payload.reason = adjustForm.reason;
            }

            const res = await fetch(url, {
                method: "POST",
                headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}` },
                body: JSON.stringify(payload)
            });

            if (res.ok) {
                toast({ title: "Success", description: `Stock ${adjustType === 'add' ? 'added' : 'removed'} successfully.` });
                fetchInventory();
                fetchTransactions();
                setIsAdjustOpen(false);
            } else {
                toast({ title: "Error", description: "Failed to adjust stock.", variant: "destructive" });
            }
        } catch (error) {
            console.error("Adjustment error:", error);
            toast({ title: "Error", description: "An unexpected error occurred.", variant: "destructive" });
        }
    };

    const getImageUrl = (url: string) => {
        if (!url) return "";
        let formattedUrl = url.replace(/\\/g, '/');
        if (formattedUrl.includes("example.com")) formattedUrl = "/images/paneer 500g.png"; 

        if (formattedUrl.startsWith("public/")) {
            formattedUrl = "/" + formattedUrl.substring(7);
        } else if (formattedUrl.startsWith("/public/")) {
            formattedUrl = formattedUrl.substring(7);
        }
        return formattedUrl;
    };

    return (
        <div className="-m-4 lg:-m-6 p-4 lg:p-6 bg-[#F5F7FA] min-h-[calc(100vh-4rem)]">
            <div className="space-y-8 max-w-7xl mx-auto">
                <div>
                    <h1 className="text-[28px] font-bold text-[#2D3748]">Packaged Inventory</h1>
                </div>

                {/* Inventory Cards */}
                <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                    {inventory.map((item) => (
                        <Card key={item.packagedTypeId} className="shadow-sm border-0 rounded-2xl hover:shadow-md transition-all duration-300 bg-white p-4 sm:p-5">
                            <div className="flex flex-row h-40 gap-4 sm:gap-5">
                                {/* Half Image */}
                                <div className="w-2/5 shrink-0 bg-[#F5F7FA]/50 rounded-xl flex items-center justify-center overflow-hidden border border-gray-100">
                                    {item.imageUrl ? (
                                        <img 
                                            src={getImageUrl(item.imageUrl)} 
                                            alt={item.name}
                                            className="w-full h-full object-cover transition-transform duration-500 hover:scale-110"
                                            onError={(e) => {
                                                e.currentTarget.style.display = 'none';
                                                e.currentTarget.parentElement!.innerHTML = `<span class="text-xs font-semibold text-[#A0AEC0] px-2 text-center select-none">${item.name}</span>`;
                                            }}
                                        />
                                    ) : (
                                        <ImageIcon className="h-8 w-8 text-[#A0AEC0]/50" />
                                    )}
                                </div>
                                
                                {/* Half Text */}
                                <div className="flex-1 min-w-0 flex flex-col justify-between py-1">
                                    <div>
                                        <h3 className="text-lg font-bold truncate text-[#2D3748]" title={item.name}>{item.name}</h3>
                                        <div className="text-xs font-medium text-[#A0AEC0] mb-3">{item.productName}</div>
                                        <div className="flex items-baseline gap-1.5 border-t border-gray-100 pt-3">
                                            <span className={`text-3xl font-black ${item.availableUnits === 0 ? 'text-rose-500' : 'text-[#00A3FF]'}`}>
                                                {item.availableUnits}
                                            </span>
                                            <span className="text-xs font-medium text-[#A0AEC0]">in stock</span>
                                        </div>
                                    </div>
                                    
                                    <div className="flex gap-2 w-full mt-4">
                                        <Button size="sm" className="flex-1 shadow-sm rounded-full bg-[#00A3FF] hover:bg-[#0082CC] text-white transition-all" onClick={() => handleOpenAdjust(item, "add")}>
                                            <Plus className="h-4 w-4 sm:mr-1" /> <span className="hidden sm:inline">Add</span>
                                        </Button>
                                        <Button variant="outline" size="sm" className="flex-1 shadow-sm rounded-full transition-all text-rose-500 hover:bg-rose-50 border-rose-200 bg-white" onClick={() => handleOpenAdjust(item, "remove")}>
                                            <Minus className="h-4 w-4 sm:mr-1" /> <span className="hidden sm:inline">Remove</span>
                                        </Button>
                                    </div>
                                </div>
                            </div>
                        </Card>
                    ))}
                    {inventory.length === 0 && (
                        <div className="col-span-full py-8 text-center text-[#A0AEC0]">
                            Loading inventory or no items available...
                        </div>
                    )}
                </div>

                {/* Transaction History */}
                <div className="mt-12 space-y-6">
                    <div className="flex flex-col sm:flex-row gap-4 items-center justify-between">
                        <h2 className="text-xl font-bold text-[#2D3748]">Adjustment History</h2>

                        <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto">
                            <div className="flex flex-wrap gap-4">
                                <Select value={historyYear} onValueChange={(v) => handleFilterChange(setHistoryYear, v)}>
                                    <SelectTrigger className="w-[110px] bg-white rounded-full shadow-sm border-0 h-11 focus:ring-0">
                                        <SelectValue placeholder="Year" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        {["2024", "2025", "2026", "2027"].map(y => (
                                            <SelectItem key={y} value={y}>{y}</SelectItem>
                                        ))}
                                    </SelectContent>
                                </Select>

                                <Select value={historyMonth} onValueChange={(v) => handleFilterChange(setHistoryMonth, v)}>
                                    <SelectTrigger className="w-[140px] bg-white rounded-full shadow-sm border-0 h-11 focus:ring-0">
                                        <SelectValue placeholder="Month" />
                                    </SelectTrigger>
                                    <SelectContent className="max-h-[300px]">
                                        {[...Array(12)].map((_, i) => (
                                            <SelectItem key={i+1} value={(i+1).toString()}>
                                                {new Date(0, i).toLocaleString('default', { month: 'long' })}
                                            </SelectItem>
                                        ))}
                                    </SelectContent>
                                </Select>

                                <Select value={historyType} onValueChange={(v) => handleFilterChange(setHistoryType, v)}>
                                    <SelectTrigger className="w-[120px] bg-white rounded-full shadow-sm border-0 h-11 focus:ring-0">
                                        <SelectValue placeholder="Type" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        <SelectItem value="ALL">All Types</SelectItem>
                                        <SelectItem value="IN">IN (Add)</SelectItem>
                                        <SelectItem value="OUT">OUT (Remove)</SelectItem>
                                    </SelectContent>
                                </Select>
                            </div>

                            <div className="relative flex-1 sm:w-[250px]">
                                <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                                <Input 
                                    type="search"
                                    placeholder="Search product ID/name..." 
                                    className="pl-11 bg-white rounded-full shadow-sm h-11 transition-all duration-300 focus-visible:ring-2 focus-visible:ring-[#00A3FF] focus-visible:ring-offset-0 border-0"
                                    value={historySearch}
                                    onChange={(e) => handleFilterChange(setHistorySearch, e.target.value)}
                                />
                            </div>
                        </div>
                    </div>

                    <Card className="shadow-sm border-0 rounded-2xl overflow-hidden">
                        <CardContent className="p-0">
                            <Table>
                                <TableHeader>
                                    <TableRow className="bg-white hover:bg-white border-b border-gray-100">
                                        <TableHead className="py-4 font-semibold text-[#A0AEC0]">Product Name</TableHead>
                                        <TableHead className="py-4 font-semibold text-[#A0AEC0]">Lot ID</TableHead>
                                        <TableHead className="py-4 font-semibold text-[#A0AEC0]">Type</TableHead>
                                        <TableHead className="py-4 font-semibold text-[#A0AEC0]">Qty</TableHead>
                                        <TableHead className="py-4 font-semibold text-[#A0AEC0]">Reason</TableHead>
                                        <TableHead className="py-4 font-semibold text-[#A0AEC0]">Date</TableHead>
                                    </TableRow>
                                </TableHeader>
                                <TableBody className="bg-white">
                                    {history.length === 0 ? (
                                        <TableRow>
                                            <TableCell colSpan={5} className="h-32 text-center text-[#A0AEC0]">
                                                No adjustment history matches your filters.
                                            </TableCell>
                                        </TableRow>
                                    ) : (
                                        history.map((record) => (
                                            <TableRow key={record.id} className="hover:bg-slate-50/50 transition-colors border-b border-gray-50 last:border-0">
                                                <TableCell className="text-[#2D3748] font-medium">{record.packagedTypeName}</TableCell>
                                                <TableCell className="text-[#A0AEC0] font-mono text-xs">{record.lotId || "-"}</TableCell>
                                                <TableCell>
                                                    <span className={`px-2 py-1 rounded-full text-xs font-semibold ${record.type === 'IN' ? 'bg-emerald-100 text-emerald-700' : 'bg-rose-100 text-rose-700'}`}>
                                                        {record.type}
                                                    </span>
                                                </TableCell>
                                                <TableCell className={`font-semibold ${record.type === 'IN' ? 'text-emerald-500' : 'text-rose-500'}`}>
                                                    {record.type === 'IN' ? '+' : ''}{record.quantity}
                                                </TableCell>
                                                <TableCell className="text-[#A0AEC0] truncate max-w-[200px]">{record.reason}</TableCell>
                                                <TableCell className="font-medium text-[#2D3748]">
                                                    {new Date(record.date).toLocaleDateString(undefined, {
                                                        year: 'numeric',
                                                        month: 'short',
                                                        day: 'numeric'
                                                    })}
                                                </TableCell>
                                            </TableRow>
                                        ))
                                    )}
                                </TableBody>
                            </Table>
                            {totalPages > 1 && (
                                <div className="flex justify-between items-center px-4 py-3 bg-white border-t border-gray-100">
                                    <Button 
                                        variant="outline" 
                                        size="sm" 
                                        disabled={page === 0} 
                                        onClick={() => setPage(p => p - 1)}>
                                        Previous
                                    </Button>
                                    <span className="text-sm text-gray-500 font-medium">
                                        Page {page + 1} of {totalPages}
                                    </span>
                                    <Button 
                                        variant="outline" 
                                        size="sm" 
                                        disabled={page === totalPages - 1} 
                                        onClick={() => setPage(p => p + 1)}>
                                        Next
                                    </Button>
                                </div>
                            )}
                        </CardContent>
                    </Card>
                </div>
            </div>

            {/* Adjustment Dialog */}
            <Dialog open={isAdjustOpen} onOpenChange={setIsAdjustOpen}>
                <DialogContent className="sm:max-w-[425px]">
                    <DialogHeader>
                        <DialogTitle>{adjustType === 'add' ? 'Add Stock' : 'Remove Stock'}</DialogTitle>
                        <p className="text-sm text-muted-foreground">Adjusting stock for: <span className="font-semibold text-foreground">{selectedItem?.name}</span></p>
                    </DialogHeader>
                    <div className="grid gap-4 py-4">
                        <div className="space-y-2">
                            <Label htmlFor="quantity">Quantity (Units)</Label>
                            <Input
                                id="quantity"
                                type="number"
                                value={adjustForm.quantity}
                                onChange={(e) => setAdjustForm({ ...adjustForm, quantity: e.target.value })}
                                placeholder="e.g. 50"
                            />
                        </div>
                        {adjustType === "remove" && (
                            <>
                                <div className="space-y-2">
                                    <Label htmlFor="lotId">Lot ID</Label>
                                    <Input
                                        id="lotId"
                                        value={adjustForm.lotId}
                                        onChange={(e) => setAdjustForm({ ...adjustForm, lotId: e.target.value })}
                                        placeholder="e.g. LOT-12345"
                                    />
                                </div>
                                <div className="space-y-2">
                                    <Label htmlFor="reason">Reason for removal</Label>
                                    <Select value={adjustForm.reason} onValueChange={(v) => setAdjustForm({ ...adjustForm, reason: v })}>
                                        <SelectTrigger id="reason">
                                            <SelectValue placeholder="Select reason" />
                                        </SelectTrigger>
                                        <SelectContent>
                                            <SelectItem value="SALE">Sale</SelectItem>
                                            <SelectItem value="DAMAGED">Damaged/Spoiled</SelectItem>
                                            <SelectItem value="EXPIRED">Expired</SelectItem>
                                            <SelectItem value="OTHER">Other</SelectItem>
                                        </SelectContent>
                                    </Select>
                                </div>
                            </>
                        )}
                    </div>
                    <DialogFooter>
                        <DialogClose asChild>
                            <Button type="button" variant="outline">
                                Cancel
                            </Button>
                        </DialogClose>
                        <Button type="button" onClick={handleAdjustSubmit}>Confirm Adjustment</Button>
                    </DialogFooter>
                </DialogContent>
            </Dialog>

        </div>
    );
}
