import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { useNavigate, useParams } from "@tanstack/react-router";
import { ArrowLeft } from "lucide-react";
import React from "react";
import { toast } from "sonner";
import LoadingState from "../../components/LoadingState";
import ProductForm from "../../components/ProductForm";
import {
  useCreateProduct,
  useGetProduct,
  useUpdateProduct,
  useUploadProductPhoto,
} from "../../hooks/useQueries";

export default function ProductEditorPage() {
  const { productId } = useParams({ strict: false });
  const navigate = useNavigate();
  const isEditing = productId && productId !== "new";

  const { data: product, isLoading } = useGetProduct(
    isEditing ? productId : undefined,
  );
  const createProduct = useCreateProduct();
  const updateProduct = useUpdateProduct();
  const uploadPhoto = useUploadProductPhoto();

  const handleSubmit = async (data: any) => {
    try {
      if (isEditing && product) {
        await updateProduct.mutateAsync({
          productId: product.id,
          ...data,
        });
        toast.success("Product updated successfully!");
      } else {
        const newProductId = await createProduct.mutateAsync(data);
        toast.success("Product created successfully!");
        navigate({
          to: "/dashboard/products/$productId",
          params: { productId: newProductId.toString() },
        });
      }
    } catch (error) {
      console.error("Product save error:", error);
      toast.error("Failed to save product. Please try again.");
      throw error;
    }
  };

  const handlePhotoUpload = async (photo: any) => {
    if (!product) return;
    try {
      await uploadPhoto.mutateAsync({
        productId: product.id,
        photo,
      });
    } catch (error) {
      console.error("Photo upload error:", error);
      toast.error("Failed to upload photo");
      throw error;
    }
  };

  if (isLoading) {
    return (
      <div className="max-w-2xl mx-auto">
        <LoadingState message="Loading product..." />
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <Button
        variant="ghost"
        onClick={() => navigate({ to: "/dashboard/products" })}
        className="gap-2"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to Products
      </Button>

      <Card>
        <CardHeader>
          <CardTitle>
            {isEditing ? "Edit Product" : "Create New Product"}
          </CardTitle>
          <CardDescription>
            {isEditing
              ? "Update your product details, pricing, and files."
              : "Add a new digital product to your storefront."}
          </CardDescription>
        </CardHeader>
        <CardContent>
          <ProductForm
            product={product}
            onSubmit={handleSubmit}
            onPhotoUpload={isEditing ? handlePhotoUpload : undefined}
            isSubmitting={
              createProduct.isPending ||
              updateProduct.isPending ||
              uploadPhoto.isPending
            }
          />
        </CardContent>
      </Card>
    </div>
  );
}
