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

const entries = [
  { id: "M-001", type: "Milk Collection", amount: "150 L", date: "2023-10-22" },
  { id: "S-001", type: "Sale", amount: "$450.00", date: "2023-10-22" },
  { id: "M-002", type: "Milk Collection", amount: "200 L", date: "2023-10-21" },
  { id: "S-002", type: "Sale", amount: "$230.50", date: "2023-10-21" },
  { id: "P-001", type: "Production", amount: "50kg Cheese", date: "2023-10-20" },
];


export function RecentEntriesTable() {
  return (
    <Card className="border-0 shadow-sm transition-shadow hover:shadow-lg">
      <CardHeader>
        <CardTitle>Recent Entries</CardTitle>
        <CardDescription>A log of recent activities.</CardDescription>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>ID</TableHead>
              <TableHead>Type</TableHead>
              <TableHead>Amount</TableHead>
              <TableHead className="text-right">Date</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {entries.map((entry) => (
              <TableRow key={entry.id}>
                <TableCell className="font-medium">{entry.id}</TableCell>
                <TableCell>
                  <Badge variant={entry.type === 'Sale' ? 'default' : 'secondary'} className={
                    entry.type === 'Sale' ? 'bg-green-100 text-green-800' : 
                    entry.type === 'Milk Collection' ? 'bg-blue-100 text-blue-800' : ''
                  }>
                    {entry.type}
                  </Badge>
                </TableCell>
                <TableCell>{entry.amount}</TableCell>
                <TableCell className="text-right">{entry.date}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  )
}
