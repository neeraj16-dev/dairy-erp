import { API_BASE_URL } from "@/lib/api";
import React, { useState, useEffect, useCallback } from "react";
import { Search, Edit } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";
import {
    Table,
    TableHeader,
    TableRow,
    TableHead,
    TableBody,
    TableCell,
} from "@/components/ui/table";
import { Card, CardContent } from "@/components/ui/card";

export interface AdjustmentRecord {
    id: string;
    date: string;
    product: string;
    qty: number;
    type: "IN" | "OUT";
    reason: string;
    milkType?: string;
    milkUsed?: number;
}

interface ProductAdjustmentHistoryProps {
    refreshKey: number;
    onEdit?: (record: AdjustmentRecord) => void;
}

export function ProductAdjustmentHistory({ refreshKey, onEdit }: ProductAdjustmentHistoryProps) {
    const getCurrentMonthStr = () => (new Date().getMonth() + 1).toString();
    const getCurrentYearStr = () => new Date().getFullYear().toString();

    const [history, setHistory] = useState<AdjustmentRecord[]>([]);
    const [page, setPage] = useState(0);
    const [totalPages, setTotalPages] = useState(1);

    const [searchQuery, setSearchQuery] = useState("");
    const [selectedMonth, setSelectedMonth] = useState<string>(getCurrentMonthStr());
    const [selectedYear, setSelectedYear] = useState<string>(getCurrentYearStr());
    const [selectedType, setSelectedType] = useState<string>("ALL");

    const availableYears = ["2024", "2025", "2026", "2027"];

    const fetchHistory = useCallback(async () => {
        try {
            const token = localStorage.getItem("token");
            const finalType = selectedType === "ALL" ? "" : selectedType;
            const res = await fetch(`${API_BASE_URL}/api/product-transactions?page=${page}&size=10&year=${selectedYear}&month=${selectedMonth}&type=${finalType}&search=${searchQuery}`, {
                headers: { Authorization: `Bearer ${token}` }
            });
            if (res.ok) {
                const data = await res.json();
                setHistory(data.content.map((item: any) => ({
                    id: item.id.toString(),
                    date: item.date,
                    product: item.productName,
                    qty: item.quantity,
                    type: item.type,
                    reason: item.reason || "",
                    milkType: item.milkType || undefined,
                    milkUsed: item.milkUsed || undefined
                })));
                setTotalPages(data.totalPages);
            }
        } catch (error) {
            console.error("Failed to fetch history", error);
        }
    }, [page, selectedYear, selectedMonth, selectedType, searchQuery, refreshKey]);

    useEffect(() => {
        const timer = setTimeout(() => {
            fetchHistory();
        }, 300);
        return () => clearTimeout(timer);
    }, [fetchHistory]);

    const handleFilterChange = (setter: any, value: string) => {
        setter(value);
        setPage(0);
    };

    return (
        <div className="space-y-6 mt-12">
            <div className="flex flex-col sm:flex-row gap-4 items-center justify-between">
                <h2 className="text-xl font-bold text-[#2D3748]">Adjustment History</h2>

                <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto">
                    <div className="flex flex-wrap gap-4">
                        <Select value={selectedYear} onValueChange={(v) => handleFilterChange(setSelectedYear, v)}>
                            <SelectTrigger className="w-[110px] bg-white rounded-full shadow-sm border-0 h-11 focus:ring-0">
                                <SelectValue placeholder="Year" />
                            </SelectTrigger>
                            <SelectContent>
                                {availableYears.map(year => (
                                    <SelectItem key={year} value={year}>{year}</SelectItem>
                                ))}
                            </SelectContent>
                        </Select>

                        <Select value={selectedMonth} onValueChange={(v) => handleFilterChange(setSelectedMonth, v)}>
                            <SelectTrigger className="w-[140px] bg-white rounded-full shadow-sm border-0 h-11 focus:ring-0">
                                <SelectValue placeholder="Month" />
                            </SelectTrigger>
                            <SelectContent className="max-h-[300px]">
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

                        <Select value={selectedType} onValueChange={(v) => handleFilterChange(setSelectedType, v)}>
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
                            placeholder="Search product..."
                            className="pl-11 bg-white rounded-full shadow-sm h-11 transition-all duration-300 focus-visible:ring-2 focus-visible:ring-[#00A3FF] focus-visible:ring-offset-0 border-0"
                            value={searchQuery}
                            onChange={(e) => handleFilterChange(setSearchQuery, e.target.value)}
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
                                <TableHead className="py-4 font-semibold text-[#A0AEC0]">Type</TableHead>
                                <TableHead className="py-4 font-semibold text-[#A0AEC0]">Qty</TableHead>
                                <TableHead className="py-4 font-semibold text-[#A0AEC0]">Milk Type</TableHead>
                                <TableHead className="py-4 font-semibold text-[#A0AEC0]">Milk Used</TableHead>
                                <TableHead className="py-4 font-semibold text-[#A0AEC0]">Reason</TableHead>
                                <TableHead className="py-4 font-semibold text-[#A0AEC0]">Date</TableHead>
                                <TableHead className="py-4 font-semibold text-[#A0AEC0] text-right">Action</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody className="bg-white">
                            {history.length === 0 ? (
                                <TableRow>
                                    <TableCell colSpan={8} className="h-32 text-center text-[#A0AEC0]">
                                        No adjustment history matches your filters.
                                    </TableCell>
                                </TableRow>
                            ) : (
                                history.map((entry) => (
                                    <TableRow key={entry.id} className="hover:bg-slate-50/50 transition-colors border-b border-gray-50 last:border-0">
                                        <TableCell className="text-[#2D3748] font-medium">{entry.product}</TableCell>
                                        <TableCell>
                                            <span className={`px-2 py-1 rounded-full text-xs font-semibold ${entry.type === 'IN' ? 'bg-emerald-100 text-emerald-700' : 'bg-rose-100 text-rose-700'}`}>
                                                {entry.type}
                                            </span>
                                        </TableCell>
                                        <TableCell className={`font-semibold ${entry.type === 'IN' ? 'text-emerald-500' : 'text-rose-500'}`}>
                                            {entry.type === 'IN' ? '+' : ''}{entry.qty} {entry.product === "Milk" ? "L" : "g"}
                                        </TableCell>
                                        <TableCell className="text-[#A0AEC0]">{entry.milkType || "-"}</TableCell>
                                        <TableCell className="text-[#A0AEC0]">{entry.milkUsed ? `${entry.milkUsed} L` : "-"}</TableCell>
                                        <TableCell className="text-[#A0AEC0]">{entry.reason}</TableCell>
                                        <TableCell className="font-medium text-[#2D3748]">
                                            {new Date(entry.date).toLocaleDateString(undefined, {
                                                year: 'numeric',
                                                month: 'short',
                                                day: 'numeric'
                                            })}
                                        </TableCell>
                                        <TableCell className="text-right">
                                            <Button variant="ghost" size="sm" className="text-blue-500 hover:text-blue-700 hover:bg-blue-50 h-8 px-2" onClick={() => onEdit && onEdit(entry)}>
                                                <Edit className="h-4 w-4 mr-1" /> Edit
                                            </Button>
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
    );
}
