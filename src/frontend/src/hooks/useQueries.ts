import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import type { DigitalProduct, Seller } from "../backend";
import type { ExternalBlob } from "../backend";
import { useActor } from "./useActor";

// Seller Profile Queries
export function useGetCallerUserProfile() {
  const { actor, isFetching: actorFetching } = useActor();

  const query = useQuery<Seller | null>({
    queryKey: ["currentUserProfile"],
    queryFn: async () => {
      if (!actor) throw new Error("Actor not available");
      return actor.getCallerUserProfile();
    },
    enabled: !!actor && !actorFetching,
    retry: false,
  });

  return {
    ...query,
    isLoading: actorFetching || query.isLoading,
    isFetched: !!actor && query.isFetched,
  };
}

export function useSaveCallerUserProfile() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (profile: Seller) => {
      if (!actor) throw new Error("Actor not available");
      await actor.saveCallerUserProfile(profile);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["currentUserProfile"] });
    },
  });
}

// Product Queries
export function useGetAllProducts() {
  const { actor, isFetching } = useActor();

  return useQuery<DigitalProduct[]>({
    queryKey: ["products"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getAllProducts();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useGetProduct(productId: string | undefined) {
  const { actor, isFetching } = useActor();

  return useQuery<DigitalProduct | null>({
    queryKey: ["product", productId],
    queryFn: async () => {
      if (!actor || !productId) return null;
      try {
        return await actor.getProduct(BigInt(productId));
      } catch {
        return null;
      }
    },
    enabled: !!actor && !isFetching && !!productId,
  });
}

export function useCreateProduct() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (data: {
      title: string;
      description: string;
      price: bigint | null;
      file: ExternalBlob | null;
    }) => {
      if (!actor) throw new Error("Actor not available");
      return actor.createProduct(
        data.title,
        data.description,
        data.price,
        data.file,
      );
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["products"] });
    },
  });
}

export function useUpdateProduct() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (data: {
      productId: bigint;
      title: string;
      description: string;
      price: bigint | null;
      file: ExternalBlob | null;
    }) => {
      if (!actor) throw new Error("Actor not available");
      await actor.updateProduct(
        data.productId,
        data.title,
        data.description,
        data.price,
        data.file,
      );
    },
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: ["products"] });
      queryClient.invalidateQueries({
        queryKey: ["product", variables.productId.toString()],
      });
    },
  });
}

export function useUploadProductPhoto() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (data: { productId: bigint; photo: ExternalBlob }) => {
      if (!actor) throw new Error("Actor not available");
      await actor.uploadProductPhoto(data.productId, data.photo);
    },
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: ["products"] });
      queryClient.invalidateQueries({
        queryKey: ["product", variables.productId.toString()],
      });
    },
  });
}

// Order Queries
export function useCreateOrder() {
  const { actor } = useActor();

  return useMutation({
    mutationFn: async (data: {
      productId: bigint;
      buyerName: string;
      buyerEmail: string;
    }) => {
      if (!actor) throw new Error("Actor not available");
      return actor.createOrder(data.productId, data.buyerName, data.buyerEmail);
    },
  });
}

export function useFulfillOrder() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (orderId: bigint) => {
      if (!actor) throw new Error("Actor not available");
      await actor.fulfillOrder(orderId);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["orders"] });
    },
  });
}
