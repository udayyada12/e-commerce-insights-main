import { useState } from "react";
import { orders } from "@/data/orders";

const PAGE_SIZE = 15;

const OrdersTable = () => {
  const [page, setPage] = useState(0);
  const totalPages = Math.ceil(orders.length / PAGE_SIZE);
  const pageData = orders.slice(page * PAGE_SIZE, (page + 1) * PAGE_SIZE);

  return (
    <div className="rounded-xl bg-card p-6 shadow-sm border border-border">
      <h3 className="text-lg font-semibold text-card-foreground mb-1">Orders Data</h3>
      <p className="text-sm text-muted-foreground mb-4">{orders.length} records — order_id, order_date, customer_id, product_id, quantity, price, city</p>
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-border">
              {["order_id", "order_date", "customer_id", "product_id", "quantity", "price", "city"].map((col) => (
                <th key={col} className="text-left py-3 px-3 text-muted-foreground font-medium font-mono text-xs">{col}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {pageData.map((o) => (
              <tr key={o.order_id} className="border-b border-border/50 hover:bg-muted/50 transition-colors">
                <td className="py-2.5 px-3 font-mono text-card-foreground">{o.order_id}</td>
                <td className="py-2.5 px-3 font-mono text-card-foreground">{o.order_date}</td>
                <td className="py-2.5 px-3 font-mono text-card-foreground">{o.customer_id}</td>
                <td className="py-2.5 px-3 text-card-foreground">{o.product_id}</td>
                <td className="py-2.5 px-3 font-mono text-card-foreground text-right">{o.quantity}</td>
                <td className="py-2.5 px-3 font-mono text-card-foreground text-right">${o.price}</td>
                <td className="py-2.5 px-3 text-card-foreground">{o.city}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="flex items-center justify-between mt-4">
        <span className="text-xs text-muted-foreground">Page {page + 1} of {totalPages}</span>
        <div className="flex gap-2">
          <button onClick={() => setPage((p) => Math.max(0, p - 1))} disabled={page === 0} className="px-3 py-1.5 text-xs rounded-lg bg-secondary text-secondary-foreground disabled:opacity-40 hover:bg-secondary/80 transition-colors">Prev</button>
          <button onClick={() => setPage((p) => Math.min(totalPages - 1, p + 1))} disabled={page === totalPages - 1} className="px-3 py-1.5 text-xs rounded-lg bg-secondary text-secondary-foreground disabled:opacity-40 hover:bg-secondary/80 transition-colors">Next</button>
        </div>
      </div>
    </div>
  );
};

export default OrdersTable;
