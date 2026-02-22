export interface Order {
  order_id: number;
  order_date: string;
  customer_id: string;
  product_id: string;
  quantity: number;
  price: number;
  city: string;
}

const products = ["Wireless Earbuds", "Phone Case", "USB-C Cable", "Laptop Stand", "Mechanical Keyboard", "Mouse Pad", "Webcam", "Monitor Light", "Desk Mat", "Power Bank"];
const cities = ["New York", "Los Angeles", "Chicago", "Houston", "Phoenix", "San Diego", "Dallas", "Austin", "Seattle", "Denver"];
const customers = Array.from({ length: 80 }, (_, i) => `CUST-${String(i + 1).padStart(3, "0")}`);

function seededRandom(seed: number) {
  let s = seed;
  return () => {
    s = (s * 16807 + 0) % 2147483647;
    return s / 2147483647;
  };
}

function generateOrders(): Order[] {
  const rand = seededRandom(42);
  const orders: Order[] = [];
  let id = 1;

  for (let month = 1; month <= 12; month++) {
    const count = Math.floor(rand() * 30) + 25;
    for (let i = 0; i < count; i++) {
      const day = Math.floor(rand() * 28) + 1;
      const product = products[Math.floor(rand() * products.length)];
      const customer = customers[Math.floor(rand() * customers.length)];
      const city = cities[Math.floor(rand() * cities.length)];
      const quantity = Math.floor(rand() * 5) + 1;
      const basePrice = [29.99, 12.99, 9.99, 49.99, 89.99, 14.99, 59.99, 39.99, 24.99, 34.99][products.indexOf(product)];

      orders.push({
        order_id: id++,
        order_date: `2024-${String(month).padStart(2, "0")}-${String(day).padStart(2, "0")}`,
        customer_id: customer,
        product_id: product,
        quantity,
        price: basePrice,
        city,
      });
    }
  }
  return orders;
}

export const orders = generateOrders();

export function getTotalRevenue() {
  return orders.reduce((sum, o) => sum + o.quantity * o.price, 0);
}

export function getRevenueByCity() {
  const map: Record<string, number> = {};
  orders.forEach((o) => {
    map[o.city] = (map[o.city] || 0) + o.quantity * o.price;
  });
  return Object.entries(map)
    .map(([city, revenue]) => ({ city, revenue: Math.round(revenue * 100) / 100 }))
    .sort((a, b) => b.revenue - a.revenue);
}

export function getBestSellingProducts() {
  const map: Record<string, { quantity: number; revenue: number }> = {};
  orders.forEach((o) => {
    if (!map[o.product_id]) map[o.product_id] = { quantity: 0, revenue: 0 };
    map[o.product_id].quantity += o.quantity;
    map[o.product_id].revenue += o.quantity * o.price;
  });
  return Object.entries(map)
    .map(([product, data]) => ({ product, ...data, revenue: Math.round(data.revenue * 100) / 100 }))
    .sort((a, b) => b.revenue - a.revenue);
}

export function getMonthlyRevenueTrend() {
  const map: Record<string, number> = {};
  orders.forEach((o) => {
    const month = o.order_date.substring(0, 7);
    map[month] = (map[month] || 0) + o.quantity * o.price;
  });
  return Object.entries(map)
    .map(([month, revenue]) => ({ month, revenue: Math.round(revenue * 100) / 100 }))
    .sort((a, b) => a.month.localeCompare(b.month));
}

export function getRepeatCustomers(minOrders = 3) {
  const map: Record<string, number> = {};
  orders.forEach((o) => {
    map[o.customer_id] = (map[o.customer_id] || 0) + 1;
  });
  return Object.entries(map)
    .filter(([, count]) => count > minOrders)
    .map(([customer_id, orderCount]) => {
      const customerOrders = orders.filter((o) => o.customer_id === customer_id);
      const totalSpent = customerOrders.reduce((s, o) => s + o.quantity * o.price, 0);
      return { customer_id, orderCount, totalSpent: Math.round(totalSpent * 100) / 100 };
    })
    .sort((a, b) => b.orderCount - a.orderCount);
}

export function getTotalOrders() {
  return orders.length;
}

export function getUniqueCustomers() {
  return new Set(orders.map((o) => o.customer_id)).size;
}

export function getAvgOrderValue() {
  const total = getTotalRevenue();
  return Math.round((total / orders.length) * 100) / 100;
}
