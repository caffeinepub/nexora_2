import { Alert, AlertDescription } from "@/components/ui/alert";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Info, ShoppingBag } from "lucide-react";
import React from "react";
import EmptyState from "../../components/EmptyState";

export default function OrdersPage() {
  // Note: Backend doesn't have order listing capability yet
  const orders: any[] = [];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold mb-2">Orders</h1>
        <p className="text-muted-foreground">
          Manage and fulfill customer orders for your products.
        </p>
      </div>

      <Alert>
        <Info className="h-4 w-4" />
        <AlertDescription>
          Orders will appear here when customers request your products. You can
          manually mark them as fulfilled to grant download access.
        </AlertDescription>
      </Alert>

      {orders.length === 0 ? (
        <EmptyState
          icon={ShoppingBag}
          title="No Orders Yet"
          description="When customers request your products, they'll appear here for you to fulfill."
        />
      ) : (
        <div className="space-y-4">
          {/* Order list will be implemented when backend supports it */}
        </div>
      )}
    </div>
  );
}
