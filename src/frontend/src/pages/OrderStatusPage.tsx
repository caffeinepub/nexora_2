import { Alert, AlertDescription } from "@/components/ui/alert";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { useNavigate, useParams } from "@tanstack/react-router";
import { ArrowLeft, CheckCircle2, Clock, Download } from "lucide-react";
import React from "react";

export default function OrderStatusPage() {
  const { orderId } = useParams({ from: "/order/$orderId" });
  const navigate = useNavigate();

  // Note: Backend doesn't have getOrder query yet, so we show a pending status message
  const isPending = true;

  return (
    <div className="container max-w-2xl py-16 space-y-6">
      <Button
        variant="ghost"
        onClick={() => navigate({ to: "/" })}
        className="gap-2"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to Storefront
      </Button>

      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle>Order Status</CardTitle>
            <Badge
              variant={isPending ? "secondary" : "default"}
              className="gap-1"
            >
              {isPending ? (
                <>
                  <Clock className="h-3 w-3" />
                  Pending
                </>
              ) : (
                <>
                  <CheckCircle2 className="h-3 w-3" />
                  Fulfilled
                </>
              )}
            </Badge>
          </div>
          <CardDescription>Order #{orderId}</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          {isPending ? (
            <Alert>
              <Clock className="h-4 w-4" />
              <AlertDescription>
                Your order is pending fulfillment. The seller will review and
                process your request. You'll be able to download the product
                once the order is marked as fulfilled.
              </AlertDescription>
            </Alert>
          ) : (
            <>
              <Alert className="border-primary">
                <CheckCircle2 className="h-4 w-4 text-primary" />
                <AlertDescription>
                  Your order has been fulfilled! You can now download your
                  product.
                </AlertDescription>
              </Alert>
              <Button className="w-full gap-2">
                <Download className="h-4 w-4" />
                Download Product
              </Button>
            </>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
