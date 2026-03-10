import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import type React from "react";
import { useEffect, useState } from "react";
import { toast } from "sonner";
import type { DigitalProduct, ExternalBlob } from "../backend";
import FileUploadField from "./FileUploadField";
import ImageUploadField from "./ImageUploadField";

interface ProductFormProps {
  product?: DigitalProduct | null;
  onSubmit: (data: {
    title: string;
    description: string;
    price: bigint | null;
    file: ExternalBlob | null;
  }) => Promise<void>;
  onPhotoUpload?: (photo: ExternalBlob) => Promise<void>;
  isSubmitting: boolean;
}

export default function ProductForm({
  product,
  onSubmit,
  onPhotoUpload,
  isSubmitting,
}: ProductFormProps) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [price, setPrice] = useState("");
  const [file, setFile] = useState<ExternalBlob | null>(null);
  const [photo, setPhoto] = useState<ExternalBlob | null>(null);

  useEffect(() => {
    if (product) {
      setTitle(product.title);
      setDescription(product.description);
      setPrice(product.price ? (Number(product.price) / 100).toFixed(2) : "");
      setFile(product.file || null);
      setPhoto(product.photo || null);
    }
  }, [product]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!title.trim() || !description.trim()) {
      toast.error("Please fill in all required fields");
      return;
    }

    const priceInCents = price
      ? BigInt(Math.round(Number.parseFloat(price) * 100))
      : null;

    try {
      await onSubmit({
        title: title.trim(),
        description: description.trim(),
        price: priceInCents,
        file,
      });

      // Upload photo separately if changed and handler provided
      if (
        photo &&
        onPhotoUpload &&
        (!product?.photo || photo !== product.photo)
      ) {
        await onPhotoUpload(photo);
      }
    } catch (error) {
      console.error("Form submission error:", error);
      throw error;
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="space-y-2">
        <Label htmlFor="title">
          Product Title <span className="text-destructive">*</span>
        </Label>
        <Input
          id="title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="My Digital Product"
          required
          disabled={isSubmitting}
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="description">
          Description <span className="text-destructive">*</span>
        </Label>
        <Textarea
          id="description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="Describe your product..."
          rows={4}
          required
          disabled={isSubmitting}
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="price">Price (optional)</Label>
        <div className="relative">
          <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground">
            $
          </span>
          <Input
            id="price"
            type="number"
            step="0.01"
            min="0"
            value={price}
            onChange={(e) => setPrice(e.target.value)}
            placeholder="0.00"
            className="pl-7"
            disabled={isSubmitting}
          />
        </div>
        <p className="text-xs text-muted-foreground">
          Leave blank for free products
        </p>
      </div>

      <ImageUploadField
        label="Product Image"
        value={photo}
        onChange={setPhoto}
        disabled={isSubmitting}
      />

      <FileUploadField
        label="Digital File"
        value={file}
        onChange={setFile}
        disabled={isSubmitting}
      />

      <Button type="submit" className="w-full" disabled={isSubmitting}>
        {isSubmitting
          ? "Saving..."
          : product
            ? "Update Product"
            : "Create Product"}
      </Button>
    </form>
  );
}
