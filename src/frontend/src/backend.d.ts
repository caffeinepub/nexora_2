import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export class ExternalBlob {
    getBytes(): Promise<Uint8Array<ArrayBuffer>>;
    getDirectURL(): string;
    static fromURL(url: string): ExternalBlob;
    static fromBytes(blob: Uint8Array<ArrayBuffer>): ExternalBlob;
    withUploadProgress(onProgress: (percentage: number) => void): ExternalBlob;
}
export interface Seller {
    id: Principal;
    name: string;
    description?: string;
    email: string;
    contactEmail: string;
}
export interface DigitalProduct {
    id: bigint;
    title: string;
    file?: ExternalBlob;
    description: string;
    sellerId: Principal;
    photo?: ExternalBlob;
    price?: bigint;
}
export enum UserRole {
    admin = "admin",
    user = "user",
    guest = "guest"
}
export interface backendInterface {
    assignCallerUserRole(user: Principal, role: UserRole): Promise<void>;
    createOrder(productId: bigint, buyerName: string, buyerEmail: string): Promise<bigint>;
    createProduct(title: string, description: string, price: bigint | null, file: ExternalBlob | null): Promise<bigint>;
    fulfillOrder(orderId: bigint): Promise<void>;
    getAllProducts(): Promise<Array<DigitalProduct>>;
    getCallerUserProfile(): Promise<Seller | null>;
    getCallerUserRole(): Promise<UserRole>;
    getProduct(productId: bigint): Promise<DigitalProduct>;
    getUserProfile(user: Principal): Promise<Seller | null>;
    isCallerAdmin(): Promise<boolean>;
    saveCallerUserProfile(seller: Seller): Promise<void>;
    updateProduct(productId: bigint, title: string, description: string, price: bigint | null, file: ExternalBlob | null): Promise<void>;
    uploadProductPhoto(productId: bigint, photo: ExternalBlob): Promise<void>;
}
