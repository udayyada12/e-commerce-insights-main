import { getRepeatCustomers } from "@/data/orders";

const data = getRepeatCustomers(3);

const RepeatCustomersTable = () => (
  <div className="rounded-xl bg-card p-6 shadow-sm border border-border">
    <h3 className="text-lg font-semibold text-card-foreground mb-1">Repeat Customers</h3>
    <p className="text-sm text-muted-foreground mb-6">Customers with more than 3 orders</p>
    {data.length === 0 ? (
      <p className="text-sm text-muted-foreground">No repeat customers found.</p>
    ) : (
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-border">
              <th className="text-left py-3 px-2 text-muted-foreground font-medium">Customer</th>
              <th className="text-right py-3 px-2 text-muted-foreground font-medium">Orders</th>
              <th className="text-right py-3 px-2 text-muted-foreground font-medium">Total Spent</th>
            </tr>
          </thead>
          <tbody>
            {data.map((c) => (
              <tr key={c.customer_id} className="border-b border-border/50 hover:bg-muted/50 transition-colors">
                <td className="py-3 px-2 font-mono text-card-foreground">{c.customer_id}</td>
                <td className="py-3 px-2 text-right">
                  <span className="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium bg-primary/10 text-primary">
                    {c.orderCount}
                  </span>
                </td>
                <td className="py-3 px-2 text-right font-mono font-semibold text-card-foreground">${c.totalSpent.toLocaleString()}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    )}
  </div>
);

export default RepeatCustomersTable;
