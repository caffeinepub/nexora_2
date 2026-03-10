import { Alert, AlertDescription } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { ShieldAlert } from "lucide-react";
import React from "react";
import { useAuth } from "../hooks/useAuth";

export default function AccessDeniedScreen() {
  const { login } = useAuth();

  return (
    <div className="container max-w-2xl py-16">
      <Card>
        <CardHeader>
          <div className="flex items-center gap-3 mb-2">
            <ShieldAlert className="h-8 w-8 text-destructive" />
            <CardTitle className="text-2xl">Access Denied</CardTitle>
          </div>
          <CardDescription>
            You need to be logged in to access the seller dashboard.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <Alert>
            <AlertDescription>
              Please log in with your Internet Identity to manage your products,
              orders, and billing details.
            </AlertDescription>
          </Alert>
          <Button onClick={login} className="w-full">
            Login to Continue
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}
