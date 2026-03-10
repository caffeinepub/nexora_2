import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { useNavigate, useParams } from "@tanstack/react-router";
import { ArrowLeft, Package } from "lucide-react";
import React from "react";
import LoadingState from "../components/LoadingState";
import OrderRequestForm from "../components/OrderRequestForm";
import { useGetProduct } from "../hooks/useQueries";

export default function ProductDetailPage() {
  const { productId } = useParams({ from: "/product/$productId" });
  const navigate = useNavigate();
  const { data: product, isLoading } = useGetProduct(productId);

  if (isLoading) {
    return (
      <div className="container max-w-4xl py-8">
        <LoadingState message="Loading product..." />
      </div>
    );
  }

  if (!product) {
    return (
      <div className="container max-w-4xl py-16 text-center">
        <Package className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
        <h2 className="text-2xl font-bold mb-2">Product Not Found</h2>
        <p className="text-muted-foreground mb-6">
          The product you're looking for doesn't exist or has been removed.
        </p>
        <Button onClick={() => navigate({ to: "/" })}>
          <ArrowLeft className="h-4 w-4 mr-2" />
          Back to Storefront
        </Button>
      </div>
    );
  }

  return (
    <div className="container max-w-4xl py-8 space-y-6">
      <Button
        variant="ghost"
        onClick={() => navigate({ to: "/" })}
        className="gap-2"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to Storefront
      </Button>

      <div className="grid md:grid-cols-2 gap-8">
        <div className="space-y-4">
          {product.photo ? (
            <div className="aspect-square overflow-hidden rounded-lg border">
              <img
                src={product.photo.getDirectURL()}
                alt={product.title}
                className="w-full h-full object-cover"
              />
            </div>
          ) : (
            <div className="aspect-square flex items-center justify-center bg-muted rounded-lg border">
              <Package className="h-24 w-24 text-muted-foreground" />
            </div>
          )}
        </div>

        <div className="space-y-6">
          <div>
            <h1 className="text-3xl font-bold mb-2">{product.title}</h1>
            {product.price ? (
              <Badge
                variant="secondary"
                className="text-2xl font-bold px-4 py-2"
              >
                ${(Number(product.price) / 100).toFixed(2)}
              </Badge>
            ) : (
              <Badge variant="outline" className="text-xl px-4 py-2">
                Free
              </Badge>
            )}
          </div>

          <Separator />

          <div>
            <h2 className="font-semibold mb-2">Description</h2>
            <p className="text-muted-foreground whitespace-pre-wrap">
              {product.description}
            </p>
          </div>

          {product.file && (
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <Package className="h-4 w-4" />
              <span>Digital file included</span>
            </div>
          )}

          <Separator />

          <OrderRequestForm
            productId={product.id}
            productTitle={product.title}
          />
        </div>
      </div>
    </div>
  );
}
