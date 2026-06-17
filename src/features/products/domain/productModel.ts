export interface Product {
    id: number;
    name: string;
    price: number; // в рублях
    stock: number;
    imageUrl?: string;
}