import { Product } from '../../products/domain/productModel';

export interface CartItem {
    product: Product;
    quantity: number;
}