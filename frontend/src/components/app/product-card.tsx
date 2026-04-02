import { Button } from "@/components/ui/button";
import {
    Card,
    CardContent,
    CardHeader,
    CardTitle,
} from "@/components/ui/card";

interface ProductCardProps {
    productName: string;
    stock: number;
    unit: string;
    onAddStock: () => void;
    onRemoveStock: () => void;
}

export function ProductCard({ productName, stock, unit, onAddStock, onRemoveStock }: ProductCardProps) {
    return (
        <Card className="shadow-sm transition-all hover:shadow-lg hover:-translate-y-1 duration-200">
            <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium text-muted-foreground">{productName}</CardTitle>
            </CardHeader>
            <CardContent>
                <div className="text-3xl font-bold mb-4">
                    {stock} <span className="text-xl font-semibold text-muted-foreground">{unit}</span>
                </div>
                <div className="grid grid-cols-2 gap-3 mt-4">
                    <Button
                        onClick={onAddStock}
                        variant="outline"
                        className="w-full font-medium text-[#00A3FF] border-[#00A3FF] hover:bg-blue-50"
                    >
                        Add
                    </Button>
                    <Button
                        onClick={onRemoveStock}
                        className="w-full font-medium bg-[#00A3FF] hover:bg-[#008de6] text-white border-0"
                    >
                        Remove
                    </Button>
                </div>
            </CardContent>
        </Card>
    );
}
