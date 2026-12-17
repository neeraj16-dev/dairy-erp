"use client";

import { API_BASE_URL } from "@/lib/api";
import { useState, useEffect } from "react";
import { ProductCard } from "@/components/app/product-card";
import { AdjustStockModal } from "@/components/app/adjust-stock-modal";
import { ProductAdjustmentHistory, AdjustmentRecord } from "@/components/app/product-adjustment-history";

interface ProductData {
    id: number;
    name: string;
    stock: number;
    unit: string;
}

interface ProductSummary {
    productId: number;
    productName: string;
    quantity: number;
}

interface ProductType {
    id: number;
    name: string;
    unit: string;
}



export default function ProductsPage() {
    const [products, setProducts] = useState<ProductData[]>([]);
    const [refreshKey, setRefreshKey] = useState(0);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [selectedProduct, setSelectedProduct] = useState<string>("Milk");
    const [editingTransaction, setEditingTransaction] = useState<AdjustmentRecord | null>(null);
    const [adjustType, setAdjustType] = useState<"add" | "remove">("remove");

    // Fetch initial data
    const fetchData = async () => {
        try {
            const token = localStorage.getItem("token");
            const headers = { Authorization: `Bearer ${token}` };

            // Fetch Product Types
            const typesRes = await fetch(`${API_BASE_URL}/api/product-types`, { headers });
            const pTypes: ProductType[] = typesRes.ok ? await typesRes.json() : [];

            // Fetch Summaries
            const summaryRes = await fetch(`${API_BASE_URL}/api/product-transactions/summary`, { headers });
            const summaries: ProductSummary[] = summaryRes.ok ? await summaryRes.json() : [];

            // Combine
            const combined: ProductData[] = pTypes
                .filter(t => t.id !== 1 && t.name !== "Milk")
                .map(t => {
                    const s = summaries.find(x => x.productId === t.id);
                    return {
                        id: t.id,
                        name: t.name,
                        unit: t.unit,
                        stock: s ? s.quantity : 0
                    };
                });
            setProducts(combined);


        } catch (error) {
            console.error("Error fetching data:", error);
        }
    };

    useEffect(() => {
        fetchData();
    }, []);


    const handleAdjustClick = (productName: string, type: "add" | "remove") => {
        setSelectedProduct(productName);
        setAdjustType(type);
        setEditingTransaction(null);
        setIsModalOpen(true);
    };

    const handleEdit = (record: AdjustmentRecord) => {
        setSelectedProduct(record.product);
        setAdjustType(record.type === "IN" ? "add" : "remove");
        setEditingTransaction(record);
        setIsModalOpen(true);
    };

    const handleSaveStock = async (productName: string, quantity: number, reason: string, date: string, milkType?: string, milkUsed?: number) => {
        const prod = products.find(p => p.name === productName);
        if (!prod) return;

        try {
            const token = localStorage.getItem("token");
            const payload = {
                productId: prod.id,
                type: adjustType === "add" ? "IN" : "OUT",
                quantity: Number(quantity),
                reason,
                date,
                milkType: milkType ? milkType.toUpperCase() : null,
                milkUsed: milkUsed !== undefined ? Number(milkUsed) : null
            };

            const url = editingTransaction 
                ? `${API_BASE_URL}/api/product-transactions/${editingTransaction.id}`
                : `${API_BASE_URL}/api/product-transactions`;
                
            const res = await fetch(url, {
                method: editingTransaction ? "PUT" : "POST",
                headers: {
                    "Content-Type": "application/json",
                    Authorization: `Bearer ${token}`
                },
                body: JSON.stringify(payload)
            });

            if (res.ok) {
                fetchData();
                setRefreshKey(k => k + 1);
            } else {
                console.error("Failed to save transaction");
            }
        } catch (error) {
            console.error("Save error:", error);
        }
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
                    {products.length === 0 && (
                        <div className="col-span-full py-8 text-center text-muted-foreground">
                            Loading products or no products available...
                        </div>
                    )}
                </div>

                <ProductAdjustmentHistory refreshKey={refreshKey} onEdit={handleEdit} />
            </div>

            <AdjustStockModal
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
                onSave={handleSaveStock}
                defaultProduct={selectedProduct}
                actionType={adjustType}
                editingTransaction={editingTransaction}
            />
        </div>
    );
}
