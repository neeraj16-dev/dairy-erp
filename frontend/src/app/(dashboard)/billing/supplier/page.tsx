"use client";

import { API_BASE_URL } from "@/lib/api";
import React, { useState, useEffect, useMemo } from "react";
import { Check, ChevronsUpDown, Filter, X, CreditCard, Eye, Download, Search } from "lucide-react";
import { cn } from "@/lib/utils";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Checkbox } from "@/components/ui/checkbox";
import { Badge } from "@/components/ui/badge";
import { useToast } from "@/hooks/use-toast";
import type { Farmer } from "@/lib/types";

import { PaymentConfirmationDialog, type PaymentDetails } from "@/components/app/payment-confirmation-dialog";
import { InvoiceDialog, type InvoiceData } from "@/components/app/invoice-dialog";

type MilkEntry = {
  id: number;
  date: string;
  farmerCode: string;
  farmerName: string;
  type: string;
  quantity: number;
  fat: number;
  rate: number;
  totalAmount: number;
  status: string;
};

type PaymentRecord = {
  paymentId: number;
  paymentDate: string;
  farmerName: string;
  farmerCode: string;
  totalAmount: number;
  paymentMethod: string;
  referenceId: string;
};

const MOCK_FARMERS: Farmer[] = [
    { id: 1, farmerCode: "F001", name: "Sunil Kumar", phone: "9876543210", village: "Pipli", status: "ACTIVE", joinDate: "2024-01-01", address: "Local" },
    { id: 2, farmerCode: "F002", name: "Gopi Bahu", phone: "9876543211", village: "Khekra", status: "ACTIVE", joinDate: "2024-02-15", address: "Local" },
    { id: 3, farmerCode: "F003", name: "Ramesh Singh", phone: "9876543212", village: "Baghpat", status: "ACTIVE", joinDate: "2024-03-10", address: "Local" },
];

export default function SupplierBillingPage() {
  const { toast } = useToast();

  // Reference lists
  const [farmers, setFarmers] = useState<Farmer[]>([]);
  const [filteredUnpaidEntries, setFilteredUnpaidEntries] = useState<MilkEntry[]>([]);
  const [paymentHistory, setPaymentHistory] = useState<PaymentRecord[]>([]);
  const [historyPage, setHistoryPage] = useState(0);
  const [refreshTrigger, setRefreshTrigger] = useState(0);
  const [pendingPage, setPendingPage] = useState(0);

  // Filter state
  const [comboboxOpen, setComboboxOpen] = useState(false);
  const [selectedFarmerId, setSelectedFarmerId] = useState<string>("");
  const [monthFilter, setMonthFilter] = useState<string>((new Date().getMonth() + 1).toString());
  const [yearFilter, setYearFilter] = useState<string>(new Date().getFullYear().toString());

  // History Filter State
  const [historySearchQuery, setHistorySearchQuery] = useState("");
  const [historyMonthFilter, setHistoryMonthFilter] = useState<string>((new Date().getMonth() + 1).toString());
  const [historyYearFilter, setHistoryYearFilter] = useState<string>(new Date().getFullYear().toString());

  // Selection state
  const [selectedEntryIds, setSelectedEntryIds] = useState<Set<number>>(new Set());

  // Modal State
  const [isConfirmOpen, setIsConfirmOpen] = useState(false);
  const [isInvoiceOpen, setIsInvoiceOpen] = useState(false);
  const [currentInvoice, setCurrentInvoice] = useState<InvoiceData | null>(null);

  useEffect(() => {
    // Fetch farmers
    const fetchFarmers = async () => {
      try {
        const token = localStorage.getItem("token");
        const res = await fetch(`${API_BASE_URL}/api/farmers?size=100`, {
          headers: { Authorization: `Bearer ${token}` }
        });
        if (res.ok) {
          const data = await res.json();
          const fetchedFarmers = Array.isArray(data) ? data : data.content || data.data || [];
          if (fetchedFarmers.length > 0) {
              setFarmers(fetchedFarmers);
              return;
          }
        }
      } catch (err) {
        console.warn("Failed to fetch API, falling back to mock farmers");
      }
      setFarmers(MOCK_FARMERS);
    };
    fetchFarmers();
  }, []);

  useEffect(() => {
    const fetchPending = async () => {
      try {
        const token = localStorage.getItem("token");
        const url = new URL(`${API_BASE_URL}/api/billings/supplier/pending`);
        url.searchParams.append("page", pendingPage.toString());
        url.searchParams.append("size", "100"); 
        
        if (yearFilter && yearFilter !== "all") url.searchParams.append("year", yearFilter);
        if (monthFilter && monthFilter !== "all") url.searchParams.append("month", monthFilter);
        if (selectedFarmerId) url.searchParams.append("farmerId", selectedFarmerId);

        const res = await fetch(url.toString(), {
          headers: { Authorization: `Bearer ${token}` }
        });

        if (res.ok) {
          const data = await res.json();
          const content = Array.isArray(data) ? data : data.content || data.data || [];
          setFilteredUnpaidEntries(content);
        } else {
          setFilteredUnpaidEntries([]);
        }
      } catch (error) {
        console.error("Failed to fetch pending payments", error);
        setFilteredUnpaidEntries([]);
      }
    };

    fetchPending();
  }, [pendingPage, yearFilter, monthFilter, selectedFarmerId]);

  useEffect(() => {
    const fetchHistory = async () => {
      try {
        const token = localStorage.getItem("token");
        const url = new URL(`${API_BASE_URL}/api/billings/supplier/history`);
        url.searchParams.append("page", historyPage.toString());
        url.searchParams.append("size", "100"); 
        
        if (historyYearFilter && historyYearFilter !== "all") url.searchParams.append("year", historyYearFilter);
        if (historyMonthFilter && historyMonthFilter !== "all") url.searchParams.append("month", historyMonthFilter);

        const res = await fetch(url.toString(), {
          headers: { Authorization: `Bearer ${token}` }
        });

        if (res.ok) {
          const data = await res.json();
          setPaymentHistory(data.content || []);
        } else {
          setPaymentHistory([]);
        }
      } catch (error) {
        console.error("Failed to fetch payment history", error);
        setPaymentHistory([]);
      }
    };

    fetchHistory();
  }, [historyPage, historyYearFilter, historyMonthFilter, refreshTrigger]);

  const filteredHistory = useMemo(() => {
    return paymentHistory.filter(payment => {
        if (historySearchQuery) {
            const query = historySearchQuery.toLowerCase();
            return payment.farmerName.toLowerCase().includes(query) || (payment.referenceId && payment.referenceId.toLowerCase().includes(query));
        }
        return true;
    });
  }, [paymentHistory, historySearchQuery]);

  const handleClearPendingFilters = () => {
    setSelectedFarmerId("");
    setMonthFilter((new Date().getMonth() + 1).toString());
    setYearFilter(new Date().getFullYear().toString());
    setSelectedEntryIds(new Set());
  };

  // Derived state
  const isFarmerSelected = !!selectedFarmerId;
  const selectedFarmer = farmers.find(f => String(f.id) === selectedFarmerId);
  const selectedEntries = filteredUnpaidEntries.filter(e => selectedEntryIds.has(e.id));
  const totalSelectedAmount = selectedEntries.reduce((sum, entry) => sum + entry.totalAmount, 0);

  // Handlers
  const handleSelectAll = (checked: boolean) => {
    if (!isFarmerSelected) return; // Cannot select if no farmer filtered
    
    if (checked) {
        // Only select currently filtered entries
        setSelectedEntryIds(new Set(filteredUnpaidEntries.map(e => e.id)));
    } else {
        setSelectedEntryIds(new Set());
    }
  };

  const handleSelectRow = (id: number, checked: boolean) => {
    const newSelected = new Set(selectedEntryIds);
    if (checked) {
        newSelected.add(id);
    } else {
        newSelected.delete(id);
    }
    setSelectedEntryIds(newSelected);
  };



  // On farmer filter change, clear selections
  useEffect(() => {
      setSelectedEntryIds(new Set());
  }, [selectedFarmerId]);

  const handlePaySelected = () => {
     if (!selectedFarmer || selectedEntryIds.size === 0) return;
     setIsConfirmOpen(true);
  };

  const confirmPayment = async (details: PaymentDetails) => {
      const payload: any = {
        milkCollectionIds: Array.from(selectedEntryIds),
        paymentMethod: details.method,
      };

      if (details.method === "BANK") {
        payload.bankAccountNumber = details.bankAccountNumber;
        payload.ifscCode = details.ifscCode;
        payload.referenceId = details.referenceId;
      } else if (details.method === "UPI") {
        payload.upiId = details.upiId;
        payload.referenceId = details.referenceId;
      }

      try {
        const token = localStorage.getItem("token");
        const res = await fetch(`${API_BASE_URL}/api/billings/supplier/pay`, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            "Authorization": `Bearer ${token}`
          },
          body: JSON.stringify(payload)
        });

        if (!res.ok) {
          throw new Error("Payment failed on the server");
        }

        // 1. Mark selected as PAID locally for now (pending API implementation)
        setFilteredUnpaidEntries(prev => prev.filter(entry => !selectedEntryIds.has(entry.id)));

        // 2. Refresh payment history
        setRefreshTrigger(prev => prev + 1);

        // 3. Cleanup
        setSelectedEntryIds(new Set());
        setIsConfirmOpen(false);
        
        toast({
            title: "Payment Successful",
            description: `Paid ₹${totalSelectedAmount.toFixed(2)} to ${selectedFarmer?.name} via ${details.method}.`,
        });
      } catch (error) {
        console.error("Payment error:", error);
        toast({
            title: "Payment Failed",
            description: "There was an error processing the payment. Please try again.",
            variant: "destructive"
        });
      }
  };

  const openInvoice = (payment: PaymentRecord) => {
      setCurrentInvoice({
          id: String(payment.paymentId),
          referenceId: payment.referenceId || "N/A",
          date: payment.paymentDate,
          farmerName: payment.farmerName,
          totalAmount: payment.totalAmount,
          paymentMethod: payment.paymentMethod,
          entriesCount: 0
      } as any);
      setIsInvoiceOpen(true);
  };

  const isAllSelected = filteredUnpaidEntries.length > 0 && selectedEntryIds.size === filteredUnpaidEntries.length;
  const isIndeterminate = selectedEntryIds.size > 0 && selectedEntryIds.size < filteredUnpaidEntries.length;

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Supplier Payments</h1>
          <p className="text-muted-foreground mt-1 text-sm">Manage milk collection payments to farmers</p>
        </div>
      </div>

      {/* PENDING PAYMENTS SECTION */}
      <h2 className="text-xl font-bold mt-2 mb-4 flex items-center">
          Pending Payments
      </h2>
      
      {!isFarmerSelected && (
          <div className="bg-muted/50 border rounded-lg p-4 mb-4 text-center text-sm text-muted-foreground">
              Select a farmer to enable payments and select rows.
          </div>
      )}

      {/* FILTERS */}
      <div className="flex flex-col sm:flex-row gap-4 mb-6">
          <div className="flex flex-wrap gap-4">
              <Popover open={comboboxOpen} onOpenChange={setComboboxOpen}>
                  <PopoverTrigger asChild>
                      <Button
                      variant="outline"
                      role="combobox"
                      aria-expanded={comboboxOpen}
                      className="w-[200px] justify-between font-normal bg-white rounded-full shadow-sm border-0 h-11 focus:ring-0"
                      >
                      {selectedFarmerId
                          ? (() => {
                              const sf = farmers.find((f) => String(f.id) === selectedFarmerId);
                              return sf ? `${sf.name} (${sf.farmerCode})` : "Select farmer...";
                          })()
                          : "Select farmer..."}
                      <ChevronsUpDown className="ml-2 h-4 w-4 shrink-0 opacity-50" />
                      </Button>
                  </PopoverTrigger>
                  <PopoverContent className="w-[300px] p-0" align="start">
                      <Command>
                      <CommandInput placeholder="Search by name or code..." />
                      <CommandList>
                          <CommandEmpty>No farmer found.</CommandEmpty>
                          <CommandGroup>
                          {farmers.map((farmer) => (
                              <CommandItem
                                key={farmer.id}
                                value={`${farmer.name} ${farmer.farmerCode}`}
                                onSelect={() => {
                                    setSelectedFarmerId(String(farmer.id));
                                    setComboboxOpen(false);
                                }}
                              >
                              <Check
                                  className={cn(
                                  "mr-2 h-4 w-4",
                                  selectedFarmerId === String(farmer.id) ? "opacity-100" : "opacity-0"
                                  )}
                              />
                              {farmer.name} ({farmer.farmerCode})
                              </CommandItem>
                          ))}
                          </CommandGroup>
                      </CommandList>
                      </Command>
                  </PopoverContent>
              </Popover>

              <Select value={yearFilter} onValueChange={setYearFilter}>
                  <SelectTrigger className="w-[110px] bg-white rounded-full shadow-sm border-0 h-11 focus:ring-0">
                      <SelectValue placeholder="Year" />
                  </SelectTrigger>
                  <SelectContent>
                      {["2024", "2025", "2026", "2027"].map(year => (
                          <SelectItem key={year} value={year}>{year}</SelectItem>
                      ))}
                  </SelectContent>
              </Select>

              <Select value={monthFilter} onValueChange={setMonthFilter}>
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
              
              <Button variant="ghost" onClick={handleClearPendingFilters} className="text-muted-foreground bg-white rounded-full h-11 px-4 hover:bg-muted/50 border-0 shrink-0 shadow-sm focus:ring-0">
                  <X className="mr-2 h-4 w-4" /> Clear Filters
              </Button>
          </div>
      </div>

      <Card className="shadow-sm mb-8 overflow-hidden">
        <div className="overflow-x-auto">
            <Table>
                <TableHeader>
                    <TableRow>
                        <TableHead className="w-[50px] text-center">
                            <Checkbox 
                                disabled={!isFarmerSelected || filteredUnpaidEntries.length === 0}
                                checked={isAllSelected || (isIndeterminate ? "indeterminate" : false)}
                                onCheckedChange={handleSelectAll}
                            />
                        </TableHead>
                        <TableHead>Date</TableHead>
                        {!isFarmerSelected && <TableHead>Farmer</TableHead>}
                        <TableHead>Milk Type</TableHead>
                        <TableHead className="text-right">Quantity (L)</TableHead>
                        <TableHead className="text-right">Fat %</TableHead>
                        <TableHead className="text-right">Rate (₹)</TableHead>
                        <TableHead className="text-right">Total (₹)</TableHead>
                    </TableRow>
                </TableHeader>
                <TableBody>
                    {filteredUnpaidEntries.length === 0 ? (
                        <TableRow>
                            <TableCell colSpan={isFarmerSelected ? 7 : 8} className="text-center py-8 text-muted-foreground">
                                No pending payments found.
                            </TableCell>
                        </TableRow>
                    ) : (
                        filteredUnpaidEntries.map(entry => {
                            return (
                            <TableRow key={entry.id} className={cn(selectedEntryIds.has(entry.id) && "bg-primary/5")} >
                                <TableCell className="text-center">
                                    <Checkbox 
                                        disabled={!isFarmerSelected}
                                        checked={selectedEntryIds.has(entry.id)}
                                        onCheckedChange={(checked) => handleSelectRow(entry.id, !!checked)}
                                    />
                                </TableCell>
                                <TableCell>{new Date(entry.date).toLocaleDateString()}</TableCell>
                                {!isFarmerSelected && <TableCell>{entry.farmerName}</TableCell>}
                                <TableCell>
                                    <Badge variant="outline" className={entry.type === "COW" ? "text-yellow-600 bg-yellow-50" : "text-gray-600 bg-slate-50"}>
                                        {entry.type === "COW" ? "Cow" : "Buffalo"}
                                    </Badge>
                                </TableCell>
                                <TableCell className="text-right">{entry.quantity}</TableCell>
                                <TableCell className="text-right">{entry.fat.toFixed(1)}</TableCell>
                                <TableCell className="text-right">{entry.rate.toFixed(2)}</TableCell>
                                <TableCell className="text-right font-medium">₹ {entry.totalAmount.toFixed(2)}</TableCell>
                            </TableRow>
                        )})
                    )}
                </TableBody>
            </Table>
        </div>
        <div className="bg-muted/30 border-t p-4 flex flex-col sm:flex-row justify-between items-center gap-4">
            <div className="text-sm font-medium">
                {selectedEntryIds.size} row(s) selected
            </div>
            <div className="flex items-center gap-4">
                <span className="text-lg font-bold text-primary">Total: ₹ {totalSelectedAmount.toFixed(2)}</span>
                <Button 
                    disabled={selectedEntryIds.size === 0 || !isFarmerSelected}
                    onClick={handlePaySelected}
                    size="lg"
                    className="shadow-sm shadow-primary/20"
                >
                    <CreditCard className="mr-2 h-4 w-4" /> Pay Selected
                </Button>
            </div>
        </div>
      </Card>

      {/* PAYMENT HISTORY SECTION */}
      <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between mt-10 mb-4">
          <h2 className="text-xl font-bold flex items-center">
              <Check className="mr-2 h-5 w-5 text-muted-foreground" />
              Payment History
          </h2>
          
          <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto">
              <div className="flex flex-wrap gap-4">
                  <Select value={historyYearFilter} onValueChange={setHistoryYearFilter}>
                      <SelectTrigger className="w-[110px] bg-white rounded-full shadow-sm border-0 h-11 focus:ring-0">
                          <SelectValue placeholder="Year" />
                      </SelectTrigger>
                      <SelectContent>
                          {["2024", "2025", "2026", "2027"].map(year => (
                              <SelectItem key={year} value={year}>{year}</SelectItem>
                          ))}
                      </SelectContent>
                  </Select>

                  <Select value={historyMonthFilter} onValueChange={setHistoryMonthFilter}>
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
              </div>

              <div className="relative flex-1 sm:w-[250px]">
                  <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                  <Input
                      type="search"
                      placeholder="Search farmer or REF..."
                      className="pl-11 bg-white rounded-full shadow-sm h-11 transition-all duration-300 focus-visible:ring-2 border-0"
                      value={historySearchQuery}
                      onChange={(e) => setHistorySearchQuery(e.target.value)}
                  />
              </div>
          </div>
      </div>

      <Card className="shadow-sm">
        <CardContent className="p-0">
            <Table>
                <TableHeader>
                    <TableRow>
                        <TableHead>Payment Date</TableHead>
                        <TableHead>Reference ID</TableHead>
                        <TableHead>Farmer</TableHead>
                        <TableHead>Method</TableHead>
                        <TableHead className="text-right">Total Amount</TableHead>
                        <TableHead className="text-center w-[120px]">Actions</TableHead>
                    </TableRow>
                </TableHeader>
                <TableBody>
                    {filteredHistory.length === 0 ? (
                        <TableRow>
                            <TableCell colSpan={6} className="text-center py-6 text-muted-foreground">
                                No payment history found.
                            </TableCell>
                        </TableRow>
                    ) : (
                        filteredHistory.map(payment => (
                            <TableRow key={payment.paymentId}>
                                <TableCell>{new Date(payment.paymentDate).toLocaleDateString()}</TableCell>
                                <TableCell className="font-mono text-xs text-muted-foreground">{payment.referenceId || "N/A"}</TableCell>
                                <TableCell className="font-medium">{payment.farmerName}</TableCell>
                                <TableCell>
                                    <Badge variant="secondary">{payment.paymentMethod}</Badge>
                                </TableCell>
                                <TableCell className="text-right font-bold text-success/80">₹ {payment.totalAmount.toFixed(2)}</TableCell>
                                <TableCell className="text-center">
                                     <Button variant="ghost" size="icon" onClick={() => openInvoice(payment)} title="View Invoice">
                                        <Eye className="h-4 w-4 text-primary" />
                                    </Button>
                                    <Button variant="ghost" size="icon" onClick={() => openInvoice(payment)} title="Download Invoice">
                                        <Download className="h-4 w-4 text-muted-foreground" />
                                    </Button>
                                </TableCell>
                            </TableRow>
                        ))
                    )}
                </TableBody>
            </Table>
        </CardContent>
      </Card>

      <PaymentConfirmationDialog
        isOpen={isConfirmOpen}
        onOpenChange={setIsConfirmOpen}
        farmerName={selectedFarmer?.name || ""}
        totalAmount={totalSelectedAmount}
        onConfirm={confirmPayment}
      />

      <InvoiceDialog
        isOpen={isInvoiceOpen}
        onOpenChange={setIsInvoiceOpen}
        invoice={currentInvoice}
      />
    </div>
  );
}
