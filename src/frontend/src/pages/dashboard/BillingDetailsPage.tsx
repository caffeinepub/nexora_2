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
import { Textarea } from "@/components/ui/textarea";
import { CheckCircle2, Info } from "lucide-react";
import type React from "react";
import { useEffect, useState } from "react";
import { toast } from "sonner";
import LoadingState from "../../components/LoadingState";
import {
  useGetCallerUserProfile,
  useSaveCallerUserProfile,
} from "../../hooks/useQueries";

export default function BillingDetailsPage() {
  const { data: profile, isLoading } = useGetCallerUserProfile();
  const saveProfile = useSaveCallerUserProfile();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [contactEmail, setContactEmail] = useState("");
  const [description, setDescription] = useState("");

  useEffect(() => {
    if (profile) {
      setName(profile.name);
      setEmail(profile.email);
      setContactEmail(profile.contactEmail);
      setDescription(profile.description || "");
    }
  }, [profile]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!name.trim() || !email.trim()) {
      toast.error("Name and email are required");
      return;
    }

    try {
      await saveProfile.mutateAsync({
        id: null as any,
        name: name.trim(),
        email: email.trim(),
        contactEmail: contactEmail.trim() || email.trim(),
        description: description.trim() || undefined,
      });
      toast.success("Billing details updated successfully!");
    } catch (error) {
      console.error("Profile update error:", error);
      toast.error("Failed to update billing details. Please try again.");
    }
  };

  if (isLoading) {
    return <LoadingState message="Loading billing details..." />;
  }

  return (
    <div className="max-w-2xl space-y-6">
      <div>
        <h1 className="text-3xl font-bold mb-2">Billing Details</h1>
        <p className="text-muted-foreground">
          Manage your seller profile and contact information.
        </p>
      </div>

      <Alert>
        <Info className="h-4 w-4" />
        <AlertDescription>
          No payment method required! Nexora is completely free to use. These
          details help customers contact you.
        </AlertDescription>
      </Alert>

      <Card>
        <CardHeader>
          <CardTitle>Seller Profile</CardTitle>
          <CardDescription>
            Your business information visible to customers
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="name">
                Business/Legal Name <span className="text-destructive">*</span>
              </Label>
              <Input
                id="name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Your Name or Business Name"
                required
                disabled={saveProfile.isPending}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="email">
                Email <span className="text-destructive">*</span>
              </Label>
              <Input
                id="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="your@email.com"
                required
                disabled={saveProfile.isPending}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="contactEmail">Contact Email</Label>
              <Input
                id="contactEmail"
                type="email"
                value={contactEmail}
                onChange={(e) => setContactEmail(e.target.value)}
                placeholder="support@yourbusiness.com"
                disabled={saveProfile.isPending}
              />
              <p className="text-xs text-muted-foreground">
                Customer support email (defaults to your main email if left
                blank)
              </p>
            </div>

            <div className="space-y-2">
              <Label htmlFor="description">Business Description</Label>
              <Textarea
                id="description"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Tell customers about your business..."
                rows={4}
                disabled={saveProfile.isPending}
              />
            </div>

            <Button
              type="submit"
              className="w-full gap-2"
              disabled={saveProfile.isPending}
            >
              {saveProfile.isPending ? (
                "Saving..."
              ) : (
                <>
                  <CheckCircle2 className="h-4 w-4" />
                  Save Changes
                </>
              )}
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
