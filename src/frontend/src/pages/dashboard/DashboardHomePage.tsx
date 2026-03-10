import { Alert, AlertDescription } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Link } from "@tanstack/react-router";
import {
  AlertCircle,
  ArrowRight,
  CreditCard,
  Package,
  ShoppingBag,
} from "lucide-react";
import React from "react";
import { useAuth } from "../../hooks/useAuth";
import {
  useGetAllProducts,
  useGetCallerUserProfile,
} from "../../hooks/useQueries";

export default function DashboardHomePage() {
  const { identity } = useAuth();
  const { data: profile, isLoading: profileLoading } =
    useGetCallerUserProfile();
  const { data: products } = useGetAllProducts();

  const myProducts =
    products?.filter(
      (p) => p.sellerId.toString() === identity?.getPrincipal().toString(),
    ) || [];

  const needsProfileCompletion =
    !profileLoading && (!profile?.description || !profile?.contactEmail);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold mb-2">
          Welcome back{profile?.name ? `, ${profile.name}` : ""}!
        </h1>
        <p className="text-muted-foreground">
          Manage your digital products and orders from your dashboard.
        </p>
      </div>

      {needsProfileCompletion && (
        <Alert>
          <AlertCircle className="h-4 w-4" />
          <AlertDescription className="flex items-center justify-between">
            <span>
              Complete your billing details to get the most out of Nexora.
            </span>
            <Button variant="outline" size="sm" asChild>
              <Link to="/dashboard/billing">Complete Profile</Link>
            </Button>
          </AlertDescription>
        </Alert>
      )}

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              Total Products
            </CardTitle>
            <Package className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{myProducts.length}</div>
            <p className="text-xs text-muted-foreground mt-1">
              Digital products listed
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Orders</CardTitle>
            <ShoppingBag className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">0</div>
            <p className="text-xs text-muted-foreground mt-1">
              Pending fulfillment
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              Profile Status
            </CardTitle>
            <CreditCard className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {needsProfileCompletion ? "Incomplete" : "Complete"}
            </div>
            <p className="text-xs text-muted-foreground mt-1">
              Billing details
            </p>
          </CardContent>
        </Card>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Quick Actions</CardTitle>
            <CardDescription>Get started with common tasks</CardDescription>
          </CardHeader>
          <CardContent className="space-y-2">
            <Button
              variant="outline"
              className="w-full justify-between"
              asChild
            >
              <Link to="/dashboard/products/new">
                Create New Product
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
            <Button
              variant="outline"
              className="w-full justify-between"
              asChild
            >
              <Link to="/dashboard/products">
                Manage Products
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
            <Button
              variant="outline"
              className="w-full justify-between"
              asChild
            >
              <Link to="/dashboard/orders">
                View Orders
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Getting Started</CardTitle>
            <CardDescription>Tips to maximize your success</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3 text-sm">
            <div className="flex gap-2">
              <div className="rounded-full bg-primary/10 p-1 h-6 w-6 flex items-center justify-center flex-shrink-0">
                <span className="text-xs font-semibold text-primary">1</span>
              </div>
              <p className="text-muted-foreground">
                Complete your billing details with contact information
              </p>
            </div>
            <div className="flex gap-2">
              <div className="rounded-full bg-primary/10 p-1 h-6 w-6 flex items-center justify-center flex-shrink-0">
                <span className="text-xs font-semibold text-primary">2</span>
              </div>
              <p className="text-muted-foreground">
                Create your first digital product with a clear description
              </p>
            </div>
            <div className="flex gap-2">
              <div className="rounded-full bg-primary/10 p-1 h-6 w-6 flex items-center justify-center flex-shrink-0">
                <span className="text-xs font-semibold text-primary">3</span>
              </div>
              <p className="text-muted-foreground">
                Add product images and files to make your listing stand out
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
