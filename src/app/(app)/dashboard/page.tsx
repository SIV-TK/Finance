import { Button } from "@/components/ui/button";
import { FileUp } from "lucide-react";
import Alerts from "@/components/dashboard/alerts";
import BudgetStatus from "@/components/dashboard/budget-status";
import FinancialPrediction from "@/components/dashboard/financial-prediction";
import OverviewCards from "@/components/dashboard/overview-cards";
import RecentTransactions from "@/components/dashboard/recent-transactions";
import SpendingChart from "@/components/dashboard/spending-chart";

export default function DashboardPage() {
  return (
    <div className="flex flex-col gap-8">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold font-headline">Dashboard</h1>
        <Button>
          <FileUp className="mr-2 h-4 w-4" />
          Import Statement
        </Button>
      </div>

      <OverviewCards />
      
      <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <SpendingChart />
        </div>
        <div className="lg:col-span-1">
          <BudgetStatus />
        </div>
      </div>
      
      <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <RecentTransactions />
        </div>
        <div className="grid gap-8 lg:col-span-1">
          <FinancialPrediction />
          <Alerts />
        </div>
      </div>
    </div>
  );
}
