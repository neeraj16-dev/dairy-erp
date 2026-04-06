"use client";

import React, { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";

export type PaymentDetails = {
  method: "CASH" | "UPI" | "BANK";
  upiId?: string;
  bankAccountNumber?: string;
  ifscCode?: string;
  referenceId?: string;
};

type PaymentMethodUI = "Cash" | "UPI" | "Bank Transfer";

interface PaymentConfirmationDialogProps {
  isOpen: boolean;
  onOpenChange: (open: boolean) => void;
  farmerName: string;
  totalAmount: number;
  onConfirm: (details: PaymentDetails) => void;
}

export function PaymentConfirmationDialog({
  isOpen,
  onOpenChange,
  farmerName,
  totalAmount,
  onConfirm,
}: PaymentConfirmationDialogProps) {
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethodUI>("Cash");
  const [upiId, setUpiId] = useState("");
  const [bankAccountNumber, setBankAccountNumber] = useState("");
  const [ifscCode, setIfscCode] = useState("");
  const [referenceId, setReferenceId] = useState("");

  const handleConfirm = () => {
    const details: PaymentDetails = {
      method: paymentMethod === "Bank Transfer" ? "BANK" : (paymentMethod as "CASH" | "UPI"),
    };

    if (details.method === "UPI") {
      details.upiId = upiId;
      details.referenceId = referenceId;
    } else if (details.method === "BANK") {
      details.bankAccountNumber = bankAccountNumber;
      details.ifscCode = ifscCode;
      details.referenceId = referenceId;
    }

    onConfirm(details);
    // Reset state after confirmation
    setPaymentMethod("Cash");
    setUpiId("");
    setBankAccountNumber("");
    setIfscCode("");
    setReferenceId("");
  };

  return (
    <Dialog open={isOpen} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>Confirm Payment</DialogTitle>
          <DialogDescription>
            You are about to process a payment. Please select the payment method below.
          </DialogDescription>
        </DialogHeader>
        <div className="grid gap-4 py-4">
          <div className="grid grid-cols-4 items-center gap-4">
            <Label className="text-right font-medium text-muted-foreground">Farmer:</Label>
            <span className="col-span-3 font-semibold">{farmerName}</span>
          </div>
          <div className="grid grid-cols-4 items-center gap-4">
            <Label className="text-right font-medium text-muted-foreground">Total:</Label>
            <span className="col-span-3 font-bold text-lg text-primary">
              ₹ {totalAmount.toFixed(2)}
            </span>
          </div>
          <div className="grid grid-cols-4 items-start gap-4">
            <Label className="text-right font-medium text-muted-foreground mt-2">Method:</Label>
            <div className="col-span-3">
              <RadioGroup
                value={paymentMethod}
                onValueChange={(val) => setPaymentMethod(val as PaymentMethodUI)}
                className="space-y-3"
              >
                <div className="flex items-center space-x-2 border rounded-md p-3 hover:bg-muted/50 cursor-pointer">
                  <RadioGroupItem value="Cash" id="cash" />
                  <Label htmlFor="cash" className="cursor-pointer w-full">Cash</Label>
                </div>
                <div className="flex items-center space-x-2 border rounded-md p-3 hover:bg-muted/50 cursor-pointer">
                  <RadioGroupItem value="UPI" id="upi" />
                  <Label htmlFor="upi" className="cursor-pointer w-full">UPI</Label>
                </div>
                <div className="flex items-center space-x-2 border rounded-md p-3 hover:bg-muted/50 cursor-pointer">
                  <RadioGroupItem value="Bank Transfer" id="bank" />
                  <Label htmlFor="bank" className="cursor-pointer w-full">Bank Transfer</Label>
                </div>
              </RadioGroup>
            </div>
          </div>
          
          {paymentMethod === "UPI" && (
            <div className="grid grid-cols-4 items-center gap-4">
              <Label className="text-right">UPI ID</Label>
              <Input
                className="col-span-3"
                value={upiId}
                onChange={(e) => setUpiId(e.target.value)}
                placeholder="example@upi"
              />
              <Label className="text-right">Ref ID</Label>
              <Input
                className="col-span-3"
                value={referenceId}
                onChange={(e) => setReferenceId(e.target.value)}
                placeholder="Transaction Reference"
              />
            </div>
          )}

          {paymentMethod === "Bank Transfer" && (
            <div className="grid grid-cols-4 items-center gap-4">
              <Label className="text-right">Account No.</Label>
              <Input
                className="col-span-3"
                value={bankAccountNumber}
                onChange={(e) => setBankAccountNumber(e.target.value)}
                placeholder="Bank Account Number"
              />
              <Label className="text-right">IFSC Code</Label>
              <Input
                className="col-span-3"
                value={ifscCode}
                onChange={(e) => setIfscCode(e.target.value)}
                placeholder="IFSC Code"
              />
              <Label className="text-right">Ref ID</Label>
              <Input
                className="col-span-3"
                value={referenceId}
                onChange={(e) => setReferenceId(e.target.value)}
                placeholder="Transaction Reference"
              />
            </div>
          )}

        </div>
        <DialogFooter>
          <Button variant="outline" onClick={() => onOpenChange(false)}>
            Cancel
          </Button>
          <Button onClick={handleConfirm} disabled={(paymentMethod === "UPI" && (!upiId || !referenceId)) || (paymentMethod === "Bank Transfer" && (!bankAccountNumber || !ifscCode || !referenceId))}>
            Confirm Payment
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
