import { useState, useEffect } from "react";
import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
} from "@/components/ui/dialog";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";

interface AdjustStockModalProps {
    isOpen: boolean;
    onClose: () => void;
    onSave: (product: string, quantity: number, reason: string, date: string, milkType?: string, milkUsed?: number) => void;
    defaultProduct?: string;
    actionType?: "add" | "remove";
    editingTransaction?: any;
}

const PRODUCTS = ["Milk", "Curd", "Paneer", "Butter", "Ghee"];
const REMOVE_REASONS = ["Expired", "Damaged", "Manual Sale", "Testing", "Other"];
const ADD_REASONS = ["New Batch", "Purchased", "Returned", "Inventory Correction", "Other"];

export function AdjustStockModal({ isOpen, onClose, onSave, defaultProduct = "Milk", actionType = "remove", editingTransaction }: AdjustStockModalProps) {
    const [product, setProduct] = useState(defaultProduct);
    const [quantity, setQuantity] = useState("");
    const [reason, setReason] = useState("");
    const [otherReason, setOtherReason] = useState("");
    const [date, setDate] = useState("");
    const [milkType, setMilkType] = useState<string>("");
    const [milkUsed, setMilkUsed] = useState<string>("");

    useEffect(() => {
        if (isOpen) {
            if (editingTransaction) {
                setProduct(editingTransaction.product);
                setQuantity(editingTransaction.qty.toString());
                setReason(editingTransaction.reason || "");
                setDate(editingTransaction.date);
                setMilkType(editingTransaction.milkType || "");
                setMilkUsed(editingTransaction.milkUsed ? editingTransaction.milkUsed.toString() : "");
            } else {
                setProduct(defaultProduct || "Milk");
                setQuantity("");
                setReason("");
                setOtherReason("");
                setDate(new Date().toISOString().split("T")[0]);
                setMilkType("");
                setMilkUsed("");
            }
        }
    }, [isOpen, defaultProduct, editingTransaction]);

    const unit = product === "Milk" ? "L" : "g";
    const currentReasons = actionType === "add" ? ADD_REASONS : REMOVE_REASONS;

    const handleSave = () => {
        const qty = parseFloat(quantity);
        const finalMilkUsed = parseFloat(milkUsed);
        
        let isValid = !isNaN(qty) && qty > 0;
        if (actionType === "add") {
            isValid = isValid && !isNaN(finalMilkUsed) && finalMilkUsed > 0;
        }

        if (isValid) {
            const finalReason = reason === "Other" && otherReason.trim() !== "" ? otherReason : reason;
            onSave(product, qty, finalReason, date, milkType || undefined, !isNaN(finalMilkUsed) ? finalMilkUsed : undefined);
            onClose();
        }
    };

    const isQtyValid = !isNaN(parseFloat(quantity)) && parseFloat(quantity) > 0;
    const isMilkUsedValid = !isNaN(parseFloat(milkUsed)) && parseFloat(milkUsed) > 0;
    const isFormValid = actionType === "add" ? isQtyValid && isMilkUsedValid : isQtyValid;

    return (
        <Dialog open={isOpen} onOpenChange={(open) => !open && onClose()}>
            <DialogContent className="sm:max-w-md bg-[#FFFFFF] rounded-[24px] shadow-2xl animate-in fade-in zoom-in-95 duration-200 border-0 p-6 max-h-[90vh] overflow-y-auto scrollbar-hide">
                <DialogHeader className="mb-2">
                    <DialogTitle className="text-xl text-[#2D3748] font-bold">
                        {actionType === "add" ? "Add Stock" : "Remove Stock"}
                    </DialogTitle>
                </DialogHeader>

                <div className="grid gap-5 py-2">
                    <div className="space-y-2">
                        <Label className="text-[#A0AEC0] text-sm font-medium">Product</Label>
                        <Input
                            value={product}
                            disabled
                            className="h-12 border-gray-200 text-[#2D3748] font-medium rounded-lg bg-gray-50 opacity-100 disabled:opacity-100 disabled:cursor-not-allowed"
                        />
                    </div>

                    <div className="space-y-2">
                        <Label className="text-[#A0AEC0] text-sm font-medium">Quantity ({unit})</Label>
                        <Input
                            type="number"
                            value={quantity}
                            onChange={(e) => setQuantity(e.target.value)}
                            placeholder="0"
                            className="h-12 border-gray-200 focus-visible:ring-[#00A3FF] text-[#2D3748] rounded-lg"
                        />
                    </div>

                    {actionType === "remove" && (
                        <div className="space-y-2">
                            <Label className="text-[#A0AEC0] text-sm font-medium">Reason</Label>
                            <Select value={reason} onValueChange={setReason}>
                                <SelectTrigger className="w-full text-[#2D3748] h-12 border-gray-200 focus:ring-[#00A3FF] rounded-lg">
                                    <SelectValue placeholder="Select reason" />
                                </SelectTrigger>
                                <SelectContent>
                                    {currentReasons.map(r => (
                                        <SelectItem
                                            key={r}
                                            value={r}
                                            className="cursor-pointer hover:bg-blue-50 focus:bg-blue-50 transition-colors"
                                        >
                                            {r}
                                        </SelectItem>
                                    ))}
                                </SelectContent>
                            </Select>
                        </div>
                    )}

                    {actionType === "add" && (
                        <>
                            <div className="space-y-2 animate-in fade-in slide-in-from-top-2 duration-200">
                                <Label className="text-[#A0AEC0] text-sm font-medium">Milk Type</Label>
                                <Select value={milkType} onValueChange={setMilkType}>
                                    <SelectTrigger className="w-full text-[#2D3748] h-12 border-gray-200 focus:ring-[#00A3FF] rounded-lg">
                                        <SelectValue placeholder="Select milk type (optional)" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        <SelectItem value="Cow">Cow</SelectItem>
                                        <SelectItem value="Buffalo">Buffalo</SelectItem>
                                        <SelectItem value="Mixed">Mixed</SelectItem>
                                    </SelectContent>
                                </Select>
                            </div>
                            <div className="space-y-2 animate-in fade-in slide-in-from-top-2 duration-200">
                                <Label className="text-[#A0AEC0] text-sm font-medium">Milk Used (L) *</Label>
                                <Input
                                    type="number"
                                    value={milkUsed}
                                    onChange={(e) => setMilkUsed(e.target.value)}
                                    placeholder="0"
                                    className="h-12 border-gray-200 focus-visible:ring-[#00A3FF] text-[#2D3748] rounded-lg"
                                />
                            </div>
                        </>
                    )}

                    {actionType === "remove" && reason === "Other" && (
                        <div className="space-y-2 animate-in fade-in slide-in-from-top-2 duration-200">
                            <Label className="text-[#A0AEC0] text-sm font-medium">Specify Reason</Label>
                            <Input
                                value={otherReason}
                                onChange={(e) => setOtherReason(e.target.value)}
                                placeholder="Enter your reason..."
                                className="h-12 border-gray-200 focus-visible:ring-[#00A3FF] text-[#2D3748] rounded-lg"
                            />
                        </div>
                    )}

                    <div className="space-y-2">
                        <Label className="text-[#A0AEC0] text-sm font-medium">Date</Label>
                        <Input
                            type="date"
                            value={date}
                            onChange={(e) => setDate(e.target.value)}
                            className="h-12 border-gray-200 focus-visible:ring-[#00A3FF] text-[#2D3748] rounded-lg"
                        />
                    </div>
                </div>

                <div className="flex gap-3 justify-end mt-4">
                    <Button
                        variant="outline"
                        onClick={onClose}
                        className="flex-1 h-12 border-transparent bg-gray-100 text-[#A0AEC0] hover:bg-gray-200 hover:text-gray-900 rounded-xl font-medium transition-colors"
                    >
                        Cancel
                    </Button>
                    <Button
                        onClick={handleSave}
                        disabled={!isFormValid}
                        className="flex-1 h-12 bg-[#00A3FF] hover:bg-[#008de6] text-[#FFFFFF] rounded-xl font-medium transition-colors border-0 disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                        {actionType === "add" ? "Add" : "Remove"}
                    </Button>
                </div>
            </DialogContent>
        </Dialog>
    );
}
