import { makeAutoObservable, runInAction } from 'mobx';
import { RootStore } from '../../../../stores/RootStore.ts';
import { Alert } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { STORAGE_KEYS } from '../../../../shared/constants/storageKeys.ts';
import { Product } from '../../../products/domain/productModel.ts';

export class CartStore {
    items: Map<number, number> = new Map();
    savedProducts: Map<number, Product> = new Map(); // копии товаров из корзины
    loading = false;
    rootStore: RootStore;

    constructor(rootStore: RootStore) {
        this.rootStore = rootStore;
        makeAutoObservable(this);
    }

    get totalPrice(): number {
        let sum = 0;
        for (const [productId, quantity] of this.items) {
            const product = this.getProduct(productId);
            if (product) sum += product.price * quantity;
        }
        return sum;
    }

    get isCartValid(): boolean {
        return this.totalPrice >= 1000;
    }

    get cartItemsWithProducts(): { product: Product; quantity: number }[] {
        const result: { product: Product; quantity: number }[] = [];
        for (const [productId, quantity] of this.items) {
            const product = this.getProduct(productId);
            if (product) {
                result.push({ product, quantity });
            } else {
                // fallback (если товар не найден даже в savedProducts)
                result.push({
                    product: {
                        id: productId,
                        name: `Товар #${productId}`,
                        price: 0,
                        stock: 0,
                    },
                    quantity,
                });
            }
        }
        return result;
    }

    get hasUnavailableItems(): boolean {
        for (const [productId] of this.items) {
            if (!this.rootStore.productStore.getProductById(productId)) {
                return true;
            }
        }
        return false;
    }

    get totalItemsCount(): number {
        let total = 0;
        for (const quantity of this.items.values()) {
            total += quantity;
        }
        return total;
    }

    private getProduct(productId: number): Product | undefined {
        return this.rootStore.productStore.getProductById(productId) || this.savedProducts.get(productId);
    }

    private async saveCart() {
        try {
            const entries = Array.from(this.items.entries());
            await AsyncStorage.setItem(STORAGE_KEYS.CART, JSON.stringify(entries));
            const productEntries = Array.from(this.savedProducts.entries());
            await AsyncStorage.setItem(STORAGE_KEYS.CART_PRODUCTS, JSON.stringify(productEntries));
        } catch (error) {
            console.error('Failed to save cart:', error);
        }
    }

    async loadCart() {
        if (this.loading) return;
        this.loading = true;
        try {
            const storedCart = await AsyncStorage.getItem(STORAGE_KEYS.CART);
            if (storedCart) {
                const entries = JSON.parse(storedCart) as [number, number][];
                runInAction(() => {
                    this.items = new Map(entries);
                });
            }
            const storedProducts = await AsyncStorage.getItem(STORAGE_KEYS.CART_PRODUCTS);
            if (storedProducts) {
                const productEntries = JSON.parse(storedProducts) as [number, Product][];
                runInAction(() => {
                    this.savedProducts = new Map(productEntries);
                });
            }
            console.log(`Cart loaded: ${this.items.size} items, ${this.savedProducts.size} saved products`);
        } catch (error) {
            console.error('Failed to load cart:', error);
        } finally {
            runInAction(() => {
                this.loading = false;
            });
        }
    }

    addToCart(productId: number) {
        const product = this.rootStore.productStore.getProductById(productId);
        if (!product) {
            Alert.alert('Ошибка', 'Товар не найден');
            return;
        }

        const currentQuantity = this.items.get(productId) || 0;
        if (currentQuantity >= product.stock) {
            Alert.alert('Нет в наличии', `На складе осталось только ${product.stock} шт.`);
            return;
        }
        this.items.set(productId, currentQuantity + 1);
        this.savedProducts.set(productId, { ...product });
        this.saveCart();
    }

    removeFromCart(productId: number) {
        this.items.delete(productId);
        this.saveCart();
    }

    updateQuantity(productId: number, newQuantity: number) {
        if (newQuantity <= 0) {
            this.items.delete(productId);
            this.saveCart();
            return;
        }

        const product = this.rootStore.productStore.getProductById(productId);
        if (!product) {
            // Товар недоступен — удаляем из корзины
            this.items.delete(productId);
            this.saveCart();
            Alert.alert('Товар недоступен', 'Товар был удалён из корзины.');
            return;
        }

        if (newQuantity > product.stock) {
            Alert.alert('Нет в наличии', `На складе осталось только ${product.stock} шт.`);
            return;
        }
        this.items.set(productId, newQuantity);
        this.savedProducts.set(productId, { ...product });
        this.saveCart();
    }

    getQuantity(productId: number): number {
        return this.items.get(productId) || 0;
    }

    clearCart() {
        this.items.clear();
        this.savedProducts.clear();
        this.saveCart();
    }
}