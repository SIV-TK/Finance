import { BrainCircuit } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../ui/card";
import { Button } from "../ui/button";

export default function FinancialPrediction() {
  return (
    <Card className="flex flex-col">
      <CardHeader>
        <div className="flex items-start justify-between">
          <div>
            <CardTitle>Financial Prediction</CardTitle>
            <CardDescription>AI-powered future outlook</CardDescription>
          </div>
          <BrainCircuit className="h-6 w-6 text-primary" />
        </div>
      </CardHeader>
      <CardContent className="flex-grow">
        <div className="space-y-2">
          <p className="font-semibold text-lg text-primary">On Track for Success</p>
          <p className="text-sm text-muted-foreground">
            Based on your current habits, you're projected to exceed your savings goal by 15% in the next 6 months.
          </p>
          <p className="text-sm text-muted-foreground pt-2">
            <span className="font-semibold text-foreground">Recommendation:</span> Consider allocating the potential surplus towards your long-term investments.
          </p>
        </div>
      </CardContent>
    </Card>
  );
}
