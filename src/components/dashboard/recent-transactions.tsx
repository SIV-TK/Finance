import { recentTransactions, type Transaction } from "@/lib/data";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "../ui/table";
import { Badge } from "../ui/badge";
import { cn } from "@/lib/utils";

const CategoryIcon = ({ category }: { category: string }) => {
  const categoryIcons: { [key: string]: string } = {
    Income: "🟢",
    Groceries: "🛒",
    Transport: "🚗",
    Entertainment: "🎬",
    "Dining Out": "🍔",
    Utilities: "💡",
  };
  return <span className="mr-2 text-lg">{categoryIcons[category] || "💸"}</span>;
};


export default function RecentTransactions() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Recent Transactions</CardTitle>
        <CardDescription>A list of your most recent income and expenses.</CardDescription>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Description</TableHead>
              <TableHead className="hidden sm:table-cell">Category</TableHead>
              <TableHead className="text-right">Amount</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {recentTransactions.map((tx: Transaction) => (
              <TableRow key={tx.id}>
                <TableCell>
                  <div className="font-medium">{tx.description}</div>
                  <div className="text-sm text-muted-foreground md:hidden">{tx.category}</div>
                </TableCell>
                <TableCell className="hidden sm:table-cell">
                  <Badge variant="outline" className="font-normal">
                    <CategoryIcon category={tx.category}/> {tx.category}
                  </Badge>
                </TableCell>
                <TableCell className={cn(
                  "text-right font-medium",
                  tx.amount > 0 ? "text-green-600" : "text-foreground"
                )}>
                  {tx.amount > 0 ? `+` : ``}${tx.amount.toLocaleString('en-US', { style: 'currency', currency: 'USD' })}
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
}
