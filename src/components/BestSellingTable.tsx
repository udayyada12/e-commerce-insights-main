import { getBestSellingProducts } from "@/data/orders";

const data = getBestSellingProducts();
const maxRevenue = data[0]?.revenue || 1;

const BestSellingTable = () => (
  <div className="rounded-xl bg-card p-6 shadow-sm border border-border">
    <h3 className="text-lg font-semibold text-card-foreground mb-1">Best-Selling Products</h3>
    <p className="text-sm text-muted-foreground mb-6">Ranked by total revenue generated</p>
    <div className="space-y-3">
      {data.map((item, i) => (
        <div key={item.product} className="flex items-center gap-4">
          <span className="text-xs font-mono text-muted-foreground w-5 text-right">{i + 1}</span>
          <div className="flex-1 min-w-0">
            <div className="flex items-center justify-between mb-1">
              <span className="text-sm font-medium text-card-foreground truncate">{item.product}</span>
              <span className="text-sm font-semibold font-mono text-card-foreground ml-2">${item.revenue.toLocaleString()}</span>
            </div>
            <div className="h-2 rounded-full bg-secondary overflow-hidden">
              <div
                className="h-full rounded-full bg-primary transition-all"
                style={{ width: `${(item.revenue / maxRevenue) * 100}%` }}
              />
            </div>
            <span className="text-xs text-muted-foreground">{item.quantity} units sold</span>
          </div>
        </div>
      ))}
    </div>
  </div>
);

export default BestSellingTable;
