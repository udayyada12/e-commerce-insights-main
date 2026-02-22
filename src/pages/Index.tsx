import { DollarSign, ShoppingCart, Users, TrendingUp } from "lucide-react";
import KpiCard from "@/components/KpiCard";
import RevenueByCityChart from "@/components/RevenueByCityChart";
import MonthlyTrendChart from "@/components/MonthlyTrendChart";
import BestSellingTable from "@/components/BestSellingTable";
import RepeatCustomersTable from "@/components/RepeatCustomersTable";
import OrdersTable from "@/components/OrdersTable";
import { getTotalRevenue, getTotalOrders, getUniqueCustomers, getAvgOrderValue } from "@/data/orders";

const Index = () => {
  const totalRevenue = getTotalRevenue();
  const totalOrders = getTotalOrders();
  const uniqueCustomers = getUniqueCustomers();
  const avgOrderValue = getAvgOrderValue();

  return (
    <div className="min-h-screen bg-background">
      <header className="border-b border-border bg-card/80 backdrop-blur-sm sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center">
            <TrendingUp className="w-4 h-4 text-primary-foreground" />
          </div>
          <div>
            <h1 className="text-xl font-bold text-foreground tracking-tight">Sales Dashboard</h1>
            <p className="text-xs text-muted-foreground">E-Commerce Performance · 2024</p>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-6 py-8 space-y-8">
        {/* KPI Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <KpiCard
            title="Total Revenue"
            value={`$${Math.round(totalRevenue).toLocaleString()}`}
            icon={<DollarSign className="w-5 h-5 text-accent-foreground" />}
            colorClass="bg-accent"
            subtitle="All-time earnings"
          />
          <KpiCard
            title="Total Orders"
            value={totalOrders.toLocaleString()}
            icon={<ShoppingCart className="w-5 h-5 text-primary-foreground" />}
            colorClass="bg-primary"
            subtitle={`${(totalOrders / 12).toFixed(0)} avg/month`}
          />
          <KpiCard
            title="Unique Customers"
            value={uniqueCustomers.toLocaleString()}
            icon={<Users className="w-5 h-5" style={{ color: "hsl(var(--kpi-customers))" }} />}
            colorClass="bg-secondary"
            subtitle="Distinct buyers"
          />
          <KpiCard
            title="Avg Order Value"
            value={`$${avgOrderValue.toLocaleString()}`}
            icon={<TrendingUp className="w-5 h-5" style={{ color: "hsl(var(--kpi-avg))" }} />}
            colorClass="bg-secondary"
            subtitle="Revenue per order"
          />
        </div>

        {/* Charts Row */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <MonthlyTrendChart />
          <RevenueByCityChart />
        </div>

        {/* Tables Row */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <BestSellingTable />
          <RepeatCustomersTable />
        </div>

        {/* Raw Orders Data */}
        <OrdersTable />
      </main>
    </div>
  );
};

export default Index;
