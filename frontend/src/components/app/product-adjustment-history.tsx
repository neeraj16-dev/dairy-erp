import React, { useState } from "react";
import { Search } from "lucide-react";
import { Input } from "@/components/ui/input";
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
    reason: string;
}

interface ProductAdjustmentHistoryProps {
    history: AdjustmentRecord[];
}

export function ProductAdjustmentHistory({ history }: ProductAdjustmentHistoryProps) {
    const getCurrentMonthStr = () => (new Date().getMonth() + 1).toString();
    const getCurrentYearStr = () => new Date().getFullYear().toString();

    const [searchQuery, setSearchQuery] = useState("");
    // Following the previous filter's logic, but making it "All Years/Months" by default here
    // so the user actually sees their adjustments right away without being restricted.
    const [selectedMonth, setSelectedMonth] = useState<string>("all");
    const [selectedYear, setSelectedYear] = useState<string>("all");

    const availableYears = ["2024", "2025", "2026", "2027"];

    const filteredHistory = history.filter((entry) => {
        const matchesSearch = entry.product.toLowerCase().includes(searchQuery.toLowerCase());

        const entryDate = new Date(entry.date);
        if (isNaN(entryDate.getTime())) return matchesSearch;

        const entryMonth = (entryDate.getMonth() + 1).toString();
        const entryYear = entryDate.getFullYear().toString();

        const matchesMonth = selectedMonth === "all" || entryMonth === selectedMonth;
        const matchesYear = selectedYear === "all" || entryYear === selectedYear;

        return matchesSearch && matchesMonth && matchesYear;
    });

    return (
        <div className="space-y-6 mt-12">
            <div className="flex flex-col sm:flex-row gap-4 items-center justify-between">
                <h2 className="text-xl font-bold text-[#2D3748]">Adjustment History</h2>

                <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto">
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

                    <div className="relative flex-1 sm:w-[250px]">
                        <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                        <Input
                            type="search"
                            placeholder="Search product..."
                            className="pl-11 bg-white rounded-full shadow-sm h-11 transition-all duration-300 focus-visible:ring-2 focus-visible:ring-[#00A3FF] focus-visible:ring-offset-0 border-0"
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                        />
                    </div>
                </div>
            </div>

            <Card className="shadow-sm border-0 rounded-2xl overflow-hidden">
                <CardContent className="p-0">
                    <Table>
                        <TableHeader>
                            <TableRow className="bg-white hover:bg-white border-b border-gray-100">
                                <TableHead className="py-4 font-semibold text-[#A0AEC0]">Date</TableHead>
                                <TableHead className="py-4 font-semibold text-[#A0AEC0]">Product</TableHead>
                                <TableHead className="py-4 font-semibold text-[#A0AEC0]">Qty</TableHead>
                                <TableHead className="py-4 font-semibold text-[#A0AEC0]">Reason</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody className="bg-white">
                            {filteredHistory.length === 0 ? (
                                <TableRow>
                                    <TableCell colSpan={4} className="h-32 text-center text-[#A0AEC0]">
                                        No adjustment history matches your filters.
                                    </TableCell>
                                </TableRow>
                            ) : (
                                filteredHistory.map((entry) => (
                                    <TableRow key={entry.id} className="hover:bg-slate-50/50 transition-colors border-b border-gray-50 last:border-0">
                                        <TableCell className="font-medium text-[#2D3748]">
                                            {new Date(entry.date).toLocaleDateString(undefined, {
                                                year: 'numeric',
                                                month: 'short',
                                                day: 'numeric'
                                            })}
                                        </TableCell>
                                        <TableCell className="text-[#2D3748]">{entry.product}</TableCell>
                                        <TableCell className={`font-semibold ${entry.qty > 0 ? 'text-emerald-500' : 'text-rose-500'}`}>
                                            {entry.qty > 0 ? '+' : ''}{entry.qty} {entry.product === "Milk" ? "L" : "g"}
                                        </TableCell>
                                        <TableCell className="text-[#A0AEC0]">{entry.reason}</TableCell>
                                    </TableRow>
                                ))
                            )}
                        </TableBody>
                    </Table>
                </CardContent>
            </Card>
        </div>
    );
}
