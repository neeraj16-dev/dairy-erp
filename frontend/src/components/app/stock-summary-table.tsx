import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"

const stock = [
  { product: "Fresh Milk", quantity: "1200 L", status: "In Stock" },
  { product: "Cheddar Cheese", quantity: "50 kg", status: "In Stock" },
  { product: "Greek Yogurt", quantity: "5 kg", status: "Low Stock" },
  { product: "Unsalted Butter", quantity: "20 kg", status: "In Stock" },
  { product: "Organic Ghee", quantity: "0 kg", status: "Out of Stock" },
];

export function StockSummaryTable() {
  return (
    <Card className="border-0 shadow-sm transition-shadow hover:shadow-lg">
      <CardHeader>
        <CardTitle>Stock Summary</CardTitle>
        <CardDescription>Overview of current product inventory.</CardDescription>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Product</TableHead>
              <TableHead>Quantity</TableHead>
              <TableHead className="text-right">Status</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {stock.map((item) => (
              <TableRow key={item.product}>
                <TableCell className="font-medium">{item.product}</TableCell>
                <TableCell>{item.quantity}</TableCell>
                <TableCell className="text-right">
                  <Badge 
                    variant={
                      item.status === 'In Stock' ? 'secondary' : 'destructive'
                    }
                    className={
                      item.status === 'In Stock' ? 'bg-green-100 text-green-800' :
                      item.status === 'Low Stock' ? 'bg-yellow-100 text-yellow-800' : 'bg-red-100 text-red-800'
                    }
                  >
                    {item.status}
                  </Badge>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  )
}
