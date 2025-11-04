import { budgetStatusData } from "@/lib/data";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../ui/card";
import { Progress } from "../ui/progress";

export default function BudgetStatus() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Budget Status</CardTitle>
        <CardDescription>Your spending vs. your budget for this month.</CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        {budgetStatusData.map((item) => {
          const percentage = (item.spent / item.budget) * 100;
          return (
            <div key={item.category} className="space-y-2">
              <div className="flex justify-between items-baseline">
                <p className="font-medium">{item.category}</p>
                <p className="text-sm text-muted-foreground">
                  <span className="font-semibold text-foreground">${item.spent.toFixed(2)}</span> / ${item.budget.toFixed(2)}
                </p>
              </div>
              <Progress value={percentage} />
            </div>
          );
        })}
      </CardContent>
    </Card>
  );
}
