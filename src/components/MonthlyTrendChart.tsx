import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid, Area, AreaChart } from "recharts";
import { getMonthlyRevenueTrend } from "@/data/orders";

const data = getMonthlyRevenueTrend().map((d) => ({
  ...d,
  label: new Date(d.month + "-01").toLocaleDateString("en-US", { month: "short" }),
}));

const MonthlyTrendChart = () => (
  <div className="rounded-xl bg-card p-6 shadow-sm border border-border">
    <h3 className="text-lg font-semibold text-card-foreground mb-1">Monthly Revenue Trend</h3>
    <p className="text-sm text-muted-foreground mb-6">Revenue performance over 2024</p>
    <ResponsiveContainer width="100%" height={320}>
      <AreaChart data={data} margin={{ left: 10, right: 10 }}>
        <defs>
          <linearGradient id="revenueGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="hsl(var(--accent))" stopOpacity={0.3} />
            <stop offset="100%" stopColor="hsl(var(--accent))" stopOpacity={0} />
          </linearGradient>
        </defs>
        <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
        <XAxis dataKey="label" tick={{ fontSize: 12, fill: "hsl(var(--muted-foreground))" }} axisLine={false} tickLine={false} />
        <YAxis tick={{ fontSize: 12, fill: "hsl(var(--muted-foreground))" }} axisLine={false} tickLine={false} tickFormatter={(v) => `$${(v / 1000).toFixed(0)}k`} />
        <Tooltip
          contentStyle={{ background: "hsl(var(--card))", border: "1px solid hsl(var(--border))", borderRadius: 8, fontSize: 13 }}
          formatter={(value: number) => [`$${value.toLocaleString()}`, "Revenue"]}
        />
        <Area type="monotone" dataKey="revenue" stroke="hsl(var(--accent))" strokeWidth={2.5} fill="url(#revenueGrad)" />
      </AreaChart>
    </ResponsiveContainer>
  </div>
);

export default MonthlyTrendChart;
