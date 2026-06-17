export interface Order {
    items: { productId: number; quantity: number }[];
    options: string[]; // id выбранных опций
    total: number;
}