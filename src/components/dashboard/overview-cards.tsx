import { DollarSign, TrendingDown, TrendingUp } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";

const overviewData = [
  {
    title: "Total Balance",
    value: "$12,345.67",
    change: "+2.5%",
    icon: <DollarSign className="h-5 w-5 text-muted-foreground" />,
  },
  {
    title: "Monthly Income",
    value: "$3,000.00",
    change: "from Salary",
    icon: <TrendingUp className="h-5 w-5 text-muted-foreground" />,
  },
  {
    title: "Monthly Expenses",
    value: "$1,254.32",
    change: "-10.2%",
    icon: <TrendingDown className="h-5 w-5 text-muted-foreground" />,
  },
];

export default function OverviewCards() {
  return (
    <div className="grid gap-4 md:grid-cols-3">
      {overviewData.map((item) => (
        <Card key={item.title}>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">{item.title}</CardTitle>
            {item.icon}
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{item.value}</div>
            <p className="text-xs text-muted-foreground">{item.change} vs last month</p>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
