"use client";

import { API_BASE_URL } from "@/lib/api";
import React, { useRef, useState, useEffect } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { Download, Printer, Loader2 } from "lucide-react";
import html2canvas from "html2canvas";
import jsPDF from "jspdf";

export interface InvoiceData {
  id: string;
  referenceId: string;
  date: string;
  farmerName: string;
  totalAmount: number;
  paymentMethod: string;
  entriesCount?: number;
}

interface InvoiceDialogProps {
  isOpen: boolean;
  onOpenChange: (open: boolean) => void;
  invoice: InvoiceData | null;
}

export function InvoiceDialog({
  isOpen,
  onOpenChange,
  invoice,
}: InvoiceDialogProps) {
  const printRef = useRef<HTMLDivElement>(null);
  const [invoiceData, setInvoiceData] = useState<any>(null);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    if (isOpen && invoice?.id) {
      setIsLoading(true);
      const token = localStorage.getItem("token");
      fetch(`${API_BASE_URL}/api/billings/supplier/invoice/${invoice.id}`, {
        headers: { Authorization: `Bearer ${token}` }
      })
      .then(res => {
          if (!res.ok) throw new Error("Failed to fetch");
          return res.json();
      })
      .then(data => {
          setInvoiceData(data);
          setIsLoading(false);
      })
      .catch(err => {
          console.error(err);
          setIsLoading(false);
      });
    } else {
      setInvoiceData(null);
    }
  }, [isOpen, invoice]);

  if (!invoice) return null;

  const handlePrint = () => {
    window.print();
  };

  const handleDownload = async () => {
    if (!printRef.current) return;
    try {
      // Store original styles to restore later if needed, but here we just render
      const canvas = await html2canvas(printRef.current, { scale: 2 });
      const imgData = canvas.toDataURL("image/png");
      const pdf = new jsPDF("p", "mm", "a4");
      const pdfWidth = pdf.internal.pageSize.getWidth();
      const pdfHeight = (canvas.height * pdfWidth) / canvas.width;
      
      pdf.addImage(imgData, "PNG", 0, 0, pdfWidth, pdfHeight);
      pdf.save(`Receipt_${invoice?.referenceId || invoice.id}.pdf`);
    } catch (error) {
      console.error("Failed to generate PDF:", error);
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="sr-only">Invoice Details</DialogTitle>
        </DialogHeader>
        
        <div className="bg-card p-8 rounded-lg shadow-sm border mt-4" ref={printRef}>
          {isLoading ? (
            <div className="py-12 flex justify-center items-center">
                <Loader2 className="h-8 w-8 animate-spin text-primary" />
            </div>
          ) : (
            <>
              <div className="flex justify-between items-start mb-8">
                <div>
                  <h2 className="text-3xl font-bold text-primary mb-1">Dairy ERP</h2>
                  <p className="text-muted-foreground text-sm">Main Branch, City</p>
                  <p className="text-muted-foreground text-sm">support@dairy-erp.com</p>
                </div>
                <div className="text-right">
                  <h3 className="text-2xl font-bold uppercase tracking-wider text-muted-foreground mb-1">Receipt</h3>
                  <p className="text-sm font-medium">Ref: <span className="font-mono">{invoice.referenceId}</span></p>
                  <p className="text-sm text-muted-foreground">Date: {invoiceData ? new Date(invoiceData.date).toLocaleDateString() : new Date(invoice.date).toLocaleDateString()}</p>
                </div>
              </div>

              <Separator className="my-6" />

              <div className="grid grid-cols-2 gap-8 mb-8">
                <div>
                  <p className="text-sm font-semibold text-muted-foreground uppercase tracking-wider mb-2">Paid To:</p>
                  <p className="font-medium text-lg">{invoiceData?.farmerName || invoice.farmerName}</p>
                  <p className="text-sm text-muted-foreground">Supplier Payment</p>
                </div>
                <div className="text-right">
                  <p className="text-sm font-semibold text-muted-foreground uppercase tracking-wider mb-2">Payment Details:</p>
                  <p className="text-sm"><span className="font-medium">Method:</span> {invoiceData?.paymentMethod || invoice.paymentMethod}</p>
                  <p className="text-sm"><span className="font-medium">Status:</span> <span className="text-success font-medium">SUCCESS</span></p>
                </div>
              </div>

              <div className="border rounded-md overflow-hidden mb-8">
                <table className="w-full text-sm">
                  <thead className="bg-muted">
                    <tr>
                      <th className="px-4 py-3 text-left font-medium">Date</th>
                      <th className="px-4 py-3 text-left font-medium">Milk Type</th>
                      <th className="px-4 py-3 text-right font-medium">Quantity (L)</th>
                      <th className="px-4 py-3 text-right font-medium">Fat %</th>
                      <th className="px-4 py-3 text-right font-medium">Rate (₹)</th>
                      <th className="px-4 py-3 text-right font-medium">Amount (₹)</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y bg-background">
                    {invoiceData?.entries?.map((entry: any, idx: number) => (
                      <tr key={idx}>
                        <td className="px-4 py-3">{new Date(entry.date).toLocaleDateString()}</td>
                        <td className="px-4 py-3">
                            <span className={entry.type === "COW" ? "text-yellow-700 font-medium" : "text-gray-700 font-medium"}>
                                {entry.type === "COW" ? "Cow" : "Buffalo"}
                            </span>
                        </td>
                        <td className="px-4 py-3 text-right">{entry.quantity}</td>
                        <td className="px-4 py-3 text-right">{entry.fat.toFixed(1)}</td>
                        <td className="px-4 py-3 text-right">{entry.rate.toFixed(2)}</td>
                        <td className="px-4 py-3 text-right font-medium">{entry.amount.toFixed(2)}</td>
                      </tr>
                    ))}
                    {!invoiceData?.entries?.length && (
                      <tr>
                        <td colSpan={6} className="px-4 py-8 text-center text-muted-foreground">No detailed entries found.</td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>

              <div className="flex justify-end">
                <div className="w-1/2 sm:w-1/3">
                  <div className="flex justify-between py-2 font-medium">
                    <span>Subtotal</span>
                    <span>₹ {(invoiceData?.totalAmount || invoice.totalAmount).toFixed(2)}</span>
                  </div>
                  <Separator className="my-2" />
                  <div className="flex justify-between py-2 font-bold text-lg">
                    <span>Total Paid</span>
                    <span className="text-primary">₹ {(invoiceData?.totalAmount || invoice.totalAmount).toFixed(2)}</span>
                  </div>
                </div>
              </div>

              <div className="mt-12 pt-8 border-t text-center text-sm text-muted-foreground">
                <p>Thank you for your business.</p>
                <p>This is a computer-generated receipt.</p>
              </div>
            </>
          )}
        </div>

        <DialogFooter className="mt-6 flex sm:justify-between items-center">
           <p className="text-xs text-muted-foreground hidden sm:block">
            Internal ID: {invoice.id}
           </p>
           <div className="flex gap-2">
            <Button variant="outline" onClick={handlePrint} disabled={isLoading}>
              <Printer className="mr-2 h-4 w-4" /> Print
            </Button>
            <Button onClick={handleDownload} disabled={isLoading}>
              <Download className="mr-2 h-4 w-4" /> Download PDF
            </Button>
           </div>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
