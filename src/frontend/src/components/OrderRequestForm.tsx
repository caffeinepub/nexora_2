import { Alert, AlertDescription } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useNavigate } from "@tanstack/react-router";
import { CheckCircle2 } from "lucide-react";
import type React from "react";
import { useState } from "react";
import { toast } from "sonner";
import { useCreateOrder } from "../hooks/useQueries";

interface OrderRequestFormProps {
  productId: bigint;
  productTitle: string;
}

export default function OrderRequestForm({
  productId,
  productTitle,
}: OrderRequestFormProps) {
  const navigate = useNavigate();
  const [buyerName, setBuyerName] = useState("");
  const [buyerEmail, setBuyerEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const createOrder = useCreateOrder();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!buyerEmail.trim()) {
      toast.error("Email is required");
      return;
    }

    try {
      const orderId = await createOrder.mutateAsync({
        productId,
        buyerName: buyerName.trim() || "Anonymous",
        buyerEmail: buyerEmail.trim(),
      });
      setSubmitted(true);
      toast.success("Order request submitted!");
      navigate({
        to: "/order/$orderId",
        params: { orderId: orderId.toString() },
      });
    } catch (error) {
      console.error("Order creation error:", error);
      toast.error("Failed to submit order. Please try again.");
    }
  };

  if (submitted) {
    return (
      <Card className="border-primary/50">
        <CardHeader>
          <div className="flex items-center gap-2">
            <CheckCircle2 className="h-6 w-6 text-primary" />
            <CardTitle>Order Request Submitted!</CardTitle>
          </div>
          <CardDescription>
            Your order for "{productTitle}" has been received.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Alert>
            <AlertDescription>
              The seller will review your order and fulfill it manually. You'll
              receive access to download the product once the order is marked as
              fulfilled.
            </AlertDescription>
          </Alert>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Request This Product</CardTitle>
        <CardDescription>
          Submit your details to request "{productTitle}". No payment required!
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="buyerName">Your Name (optional)</Label>
            <Input
              id="buyerName"
              value={buyerName}
              onChange={(e) => setBuyerName(e.target.value)}
              placeholder="John Doe"
              disabled={createOrder.isPending}
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="buyerEmail">
              Email <span className="text-destructive">*</span>
            </Label>
            <Input
              id="buyerEmail"
              type="email"
              value={buyerEmail}
              onChange={(e) => setBuyerEmail(e.target.value)}
              placeholder="john@example.com"
              required
              disabled={createOrder.isPending}
            />
            <p className="text-xs text-muted-foreground">
              We'll notify you when your order is fulfilled
            </p>
          </div>
          <Button
            type="submit"
            className="w-full"
            disabled={createOrder.isPending}
          >
            {createOrder.isPending ? "Submitting..." : "Submit Order Request"}
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}
