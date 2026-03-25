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
    onAdjustStock: () => void;
}

export function ProductCard({ productName, stock, unit, onAdjustStock }: ProductCardProps) {
    return (
        <Card className="shadow-sm transition-all hover:shadow-lg hover:-translate-y-1 duration-200">
            <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium text-muted-foreground">{productName}</CardTitle>
            </CardHeader>
            <CardContent>
                <div className="text-3xl font-bold mb-4">
                    {stock} <span className="text-xl font-semibold text-muted-foreground">{unit}</span>
                </div>
                <Button
                    onClick={onAdjustStock}
                    className="w-full font-medium"
                >
                    Adjust Stock
                </Button>
            </CardContent>
        </Card>
    );
}
