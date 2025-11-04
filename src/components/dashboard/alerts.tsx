import { AlertCircle, PiggyBank, TrendingUp } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import { Alert, AlertDescription, AlertTitle } from "../ui/alert";

const alerts = [
  {
    icon: <AlertCircle className="h-4 w-4" />,
    title: "Overspending Warning",
    description: "You've used 95% of your 'Dining Out' budget.",
    variant: "destructive" as const,
  },
  {
    icon: <TrendingUp className="h-4 w-4" />,
    title: "Positive Trend",
    description: "Your savings rate increased by 5% this month. Keep it up!",
    variant: "default" as const,
  },
  {
    icon: <PiggyBank className="h-4 w-4" />,
    title: "Goal Progress",
    description: "You are 75% of the way to your 'Vacation Fund' goal.",
    variant: "default" as const,
  },
];

export default function Alerts() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Alerts & Notifications</CardTitle>
      </CardHeader>
      <CardContent className="grid gap-4">
        {alerts.map((alert, index) => (
          <Alert key={index} variant={alert.variant}>
            {alert.icon}
            <AlertTitle>{alert.title}</AlertTitle>
            <AlertDescription>{alert.description}</AlertDescription>
          </Alert>
        ))}
      </CardContent>
    </Card>
  );
}
