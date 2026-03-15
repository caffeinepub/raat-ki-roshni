import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface Product {
    id: bigint;
    name: string;
    description: string;
    imageUrl: string;
    category: string;
    price: number;
    benefit: string;
}
export interface Inquiry {
    id: bigint;
    name: string;
    email: string;
    message: string;
}
export interface backendInterface {
    addFavorite(productId: bigint): Promise<void>;
    addProduct(name: string, description: string, price: number, category: string, benefit: string, imageUrl: string): Promise<bigint>;
    deleteProduct(id: bigint): Promise<void>;
    getAllInquiries(): Promise<Array<Inquiry>>;
    getAllProducts(): Promise<Array<Product>>;
    getFavorites(): Promise<Array<Product>>;
    getProduct(id: bigint): Promise<Product>;
    removeFavorite(productId: bigint): Promise<void>;
    seedProducts(): Promise<void>;
    submitInquiry(name: string, email: string, message: string): Promise<void>;
    updateProduct(id: bigint, name: string, description: string, price: number, category: string, benefit: string, imageUrl: string): Promise<void>;
}
