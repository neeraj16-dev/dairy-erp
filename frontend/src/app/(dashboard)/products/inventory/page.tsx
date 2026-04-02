"use client";

import { useState } from "react";
import { ProductCard } from "@/components/app/product-card";
import { AdjustStockModal } from "@/components/app/adjust-stock-modal";
import { ProductAdjustmentHistory, AdjustmentRecord } from "@/components/app/product-adjustment-history";

interface ProductData {
    name: string;
    stock: number;
    unit: string;
}

const initialProducts: ProductData[] = [
    { name: "Milk", stock: 120, unit: "L" },
    { name: "Curd", stock: 12500, unit: "g" },
    { name: "Paneer", stock: 8000, unit: "g" },
    { name: "Butter", stock: 4500, unit: "g" },
    { name: "Ghee", stock: 2000, unit: "g" },
];

export default function ProductsPage() {
    const [products, setProducts] = useState<ProductData[]>(initialProducts);
    const [history, setHistory] = useState<AdjustmentRecord[]>([]);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [selectedProduct, setSelectedProduct] = useState<string>("Milk");
    const [adjustType, setAdjustType] = useState<"add" | "remove">("remove");

    const handleAdjustClick = (productName: string, type: "add" | "remove") => {
        setSelectedProduct(productName);
        setAdjustType(type);
        setIsModalOpen(true);
    };

    const handleSaveStock = (productName: string, quantity: number, reason: string, date: string, milkType?: string, milkUsed?: number) => {
        const amount = Math.abs(quantity);
        const adjustment = adjustType === "add" ? amount : -amount;

        setProducts(currentProducts =>
            currentProducts.map(p => {
                if (p.name === productName) {
                    const newStock = Math.max(0, p.stock + adjustment);
                    return { ...p, stock: newStock };
                }
                return p;
            })
        );

        setHistory(current => [
            {
                id: Math.random().toString(36).substring(7),
                date,
                product: productName,
                qty: Math.abs(adjustment),
                type: adjustType === "add" ? "IN" : "OUT",
                reason: reason || "Standard Adjustment",
                milkType,
                milkUsed
            },
            ...current
        ]);
    };

    return (
        <div className="-m-4 lg:-m-6 p-4 lg:p-6 bg-[#F5F7FA] min-h-[calc(100vh-4rem)]">
            <div className="space-y-8 max-w-7xl mx-auto">
                <div>
                    <h1 className="text-[28px] font-bold text-[#2D3748]">Products Inventory</h1>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6">
                    {products.map(product => (
                        <ProductCard
                            key={product.name}
                            productName={product.name}
                            stock={product.stock}
                            unit={product.unit}
                            onAddStock={() => handleAdjustClick(product.name, "add")}
                            onRemoveStock={() => handleAdjustClick(product.name, "remove")}
                        />
                    ))}
                </div>

                <ProductAdjustmentHistory history={history} />
            </div>

            <AdjustStockModal
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
                onSave={handleSaveStock}
                defaultProduct={selectedProduct}
                actionType={adjustType}
            />
        </div>
    );
}
