import { AppLayout } from "@/components/layout/AppLayout";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { 
  DollarSign, 
  ShoppingCart, 
  Package, 
  TrendingUp,
  AlertTriangle,
  Users,
  BarChart3,
  Plus
} from "lucide-react";

const stats = [
  {
    title: "Today's Sales",
    value: "$2,847.50",
    description: "+12% from yesterday",
    icon: DollarSign,
    color: "text-success",
  },
  {
    title: "Orders",
    value: "47",
    description: "+3 from yesterday",
    icon: ShoppingCart,
    color: "text-primary",
  },
  {
    title: "Products",
    value: "158",
    description: "5 low stock alerts",
    icon: Package,
    color: "text-warning",
  },
  {
    title: "Customers",
    value: "34",
    description: "+7 new today",
    icon: Users,
    color: "text-accent",
  },
];

const lowStockItems = [
  { name: "Classic Burger", stock: 3, category: "Food" },
  { name: "French Fries", stock: 8, category: "Sides" },
  { name: "Coca Cola", stock: 12, category: "Beverages" },
];

const recentOrders = [
  { id: "#001", customer: "John Doe", amount: "$24.50", status: "Completed" },
  { id: "#002", customer: "Sarah Smith", amount: "$31.20", status: "Pending" },
  { id: "#003", customer: "Mike Johnson", amount: "$18.75", status: "Completed" },
];

export default function Dashboard() {
  return (
    <AppLayout>
      <div className="space-y-6">
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold tracking-tight">Dashboard</h1>
            <p className="text-muted-foreground">
              Monitor your business performance and manage operations
            </p>
          </div>
          <Button variant="pos" size="lg">
            <Plus className="h-4 w-4" />
            Quick Sale
          </Button>
        </div>

        {/* Stats Grid */}
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {stats.map((stat, index) => (
            <Card key={index} className="shadow-card">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">
                  {stat.title}
                </CardTitle>
                <stat.icon className={`h-4 w-4 ${stat.color}`} />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{stat.value}</div>
                <p className="text-xs text-muted-foreground">
                  {stat.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          {/* Low Stock Alerts */}
          <Card className="shadow-card">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <AlertTriangle className="h-5 w-5 text-warning" />
                Low Stock Alerts
              </CardTitle>
              <CardDescription>
                Items that need restocking soon
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              {lowStockItems.map((item, index) => (
                <div key={index} className="flex items-center justify-between p-3 rounded-lg bg-muted/50">
                  <div>
                    <p className="font-medium">{item.name}</p>
                    <p className="text-sm text-muted-foreground">{item.category}</p>
                  </div>
                  <Badge variant={item.stock < 5 ? "destructive" : "secondary"}>
                    {item.stock} left
                  </Badge>
                </div>
              ))}
              <Button variant="outline" size="sm" className="w-full">
                <Package className="h-4 w-4" />
                Manage Inventory
              </Button>
            </CardContent>
          </Card>

          {/* Recent Orders */}
          <Card className="shadow-card">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <ShoppingCart className="h-5 w-5 text-primary" />
                Recent Orders
              </CardTitle>
              <CardDescription>
                Latest transactions from your POS
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              {recentOrders.map((order, index) => (
                <div key={index} className="flex items-center justify-between p-3 rounded-lg bg-muted/50">
                  <div>
                    <p className="font-medium">{order.id}</p>
                    <p className="text-sm text-muted-foreground">{order.customer}</p>
                  </div>
                  <div className="text-right">
                    <p className="font-medium">{order.amount}</p>
                    <Badge variant={order.status === "Completed" ? "default" : "secondary"}>
                      {order.status}
                    </Badge>
                  </div>
                </div>
              ))}
              <Button variant="outline" size="sm" className="w-full">
                <BarChart3 className="h-4 w-4" />
                View All Orders
              </Button>
            </CardContent>
          </Card>
        </div>

        {/* Quick Actions */}
        <Card className="shadow-card">
          <CardHeader>
            <CardTitle>Quick Actions</CardTitle>
            <CardDescription>
              Common tasks to manage your business
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid gap-4 md:grid-cols-3">
              <Button variant="outline" size="lg" className="h-auto p-4 flex-col gap-2">
                <ShoppingCart className="h-6 w-6" />
                <span>Open POS</span>
              </Button>
              <Button variant="outline" size="lg" className="h-auto p-4 flex-col gap-2">
                <Package className="h-6 w-6" />
                <span>Add Product</span>
              </Button>
              <Button variant="outline" size="lg" className="h-auto p-4 flex-col gap-2">
                <BarChart3 className="h-6 w-6" />
                <span>View Reports</span>
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </AppLayout>
  );
}