import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Link, useNavigate } from "@tanstack/react-router";
import { Edit, FileCheck, Package, Plus } from "lucide-react";
import React from "react";
import EmptyState from "../../components/EmptyState";
import LoadingState from "../../components/LoadingState";
import { useAuth } from "../../hooks/useAuth";
import { useGetAllProducts } from "../../hooks/useQueries";

export default function ProductsPage() {
  const navigate = useNavigate();
  const { identity } = useAuth();
  const { data: products, isLoading } = useGetAllProducts();

  const myProducts =
    products?.filter(
      (p) => p.sellerId.toString() === identity?.getPrincipal().toString(),
    ) || [];

  if (isLoading) {
    return <LoadingState message="Loading your products..." />;
  }

  if (myProducts.length === 0) {
    return (
      <div>
        <div className="flex items-center justify-between mb-6">
          <h1 className="text-3xl font-bold">My Products</h1>
        </div>
        <EmptyState
          icon={Package}
          title="No Products Yet"
          description="Create your first digital product to start selling on Nexora."
          action={{
            label: "Create Product",
            onClick: () => navigate({ to: "/dashboard/products/new" }),
          }}
        />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold">My Products</h1>
        <Button
          onClick={() => navigate({ to: "/dashboard/products/new" })}
          className="gap-2"
        >
          <Plus className="h-4 w-4" />
          Create Product
        </Button>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {myProducts.map((product) => (
          <Card key={product.id.toString()} className="flex flex-col">
            {product.photo && (
              <div className="aspect-video overflow-hidden rounded-t-lg">
                <img
                  src={product.photo.getDirectURL()}
                  alt={product.title}
                  className="w-full h-full object-cover"
                />
              </div>
            )}
            <CardHeader>
              <CardTitle className="line-clamp-1">{product.title}</CardTitle>
              <CardDescription className="line-clamp-2">
                {product.description}
              </CardDescription>
            </CardHeader>
            <CardContent className="flex-1 space-y-2">
              <div className="flex items-center gap-2">
                {product.price ? (
                  <Badge variant="secondary">
                    ${(Number(product.price) / 100).toFixed(2)}
                  </Badge>
                ) : (
                  <Badge variant="outline">Free</Badge>
                )}
                {product.file && (
                  <Badge variant="outline" className="gap-1">
                    <FileCheck className="h-3 w-3" />
                    File
                  </Badge>
                )}
              </div>
            </CardContent>
            <CardFooter>
              <Button
                variant="outline"
                className="w-full gap-2"
                onClick={() =>
                  navigate({
                    to: "/dashboard/products/$productId",
                    params: { productId: product.id.toString() },
                  })
                }
              >
                <Edit className="h-4 w-4" />
                Edit Product
              </Button>
            </CardFooter>
          </Card>
        ))}
      </div>
    </div>
  );
}
