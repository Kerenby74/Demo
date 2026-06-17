import { CartStore } from '../../src/features/cart/data/stores/cartStore';
import { ProductStore } from '../../src/features/products/data/stores/productStore';
import { RootStore } from '../../src/stores/RootStore';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Alert } from 'react-native';

// Alert замокан глобально в jest.setup.js, но для TypeScript импорт не требуется

describe('CartStore', () => {
    let rootStore: RootStore;
    let cartStore: CartStore;
    let productStore: ProductStore;

    beforeEach(() => {
        // Сбрасываем моки
        jest.clearAllMocks();
        (AsyncStorage.getItem as jest.Mock).mockReset();
        (AsyncStorage.setItem as jest.Mock).mockReset();
        (AsyncStorage.getItem as jest.Mock).mockResolvedValue(null);

        rootStore = new RootStore();
        cartStore = rootStore.cartStore;
        productStore = rootStore.productStore;
        cartStore.clearCart();

        const testProduct = {
            id: 1,
            name: 'Тестовый товар',
            price: 1000,
            stock: 5,
        };
        productStore.products.set(1, testProduct);
    });

    describe('addToCart', () => {
        test('добавляет товар в корзину', () => {
            cartStore.addToCart(1);
            expect(cartStore.items.get(1)).toBe(1);
            expect(cartStore.savedProducts.get(1)).toBeDefined();
            expect(cartStore.totalPrice).toBe(1000);
        });

        test('не добавляет товар, если его нет в ProductStore', () => {
            cartStore.addToCart(999);
            expect(cartStore.items.get(999)).toBeUndefined();
            expect(Alert.alert).toHaveBeenCalledWith('Ошибка', 'Товар не найден');
        });

        test('не добавляет больше, чем есть на складе', () => {
            for (let i = 0; i < 5; i++) {
                cartStore.addToCart(1);
            }
            expect(cartStore.items.get(1)).toBe(5);
            cartStore.addToCart(1);
            expect(cartStore.items.get(1)).toBe(5);
            expect(Alert.alert).toHaveBeenCalledWith('Нет в наличии', expect.any(String));
        });
    });

    describe('updateQuantity', () => {
        test('увеличивает количество товара', () => {
            cartStore.addToCart(1);
            cartStore.updateQuantity(1, 3);
            expect(cartStore.items.get(1)).toBe(3);
        });

        test('удаляет товар при количестве <= 0', () => {
            cartStore.addToCart(1);
            cartStore.updateQuantity(1, 0);
            expect(cartStore.items.get(1)).toBeUndefined();
            expect(cartStore.totalPrice).toBe(0);
        });

        test('не увеличивает больше, чем на складе (Alert)', () => {
            cartStore.addToCart(1);
            expect(cartStore.items.get(1)).toBe(1);
            cartStore.updateQuantity(1, 10);
            expect(cartStore.items.get(1)).toBe(1);
            expect(Alert.alert).toHaveBeenCalledWith('Нет в наличии', expect.any(String));
        });

        test('удаляет недоступный товар (Alert)', () => {
            cartStore.addToCart(1);
            productStore.products.delete(1);
            cartStore.updateQuantity(1, 2);
            expect(cartStore.items.get(1)).toBeUndefined();
            expect(Alert.alert).toHaveBeenCalledWith('Товар недоступен', expect.any(String));
        });
    });

    describe('removeFromCart', () => {
        test('удаляет товар из корзины', () => {
            cartStore.addToCart(1);
            cartStore.removeFromCart(1);
            expect(cartStore.items.get(1)).toBeUndefined();
            expect(cartStore.totalPrice).toBe(0);
        });
    });

    describe('totalPrice', () => {
        test('считает общую сумму', () => {
            const product2 = { id: 2, name: 'Товар 2', price: 500, stock: 3 };
            productStore.products.set(2, product2);

            cartStore.addToCart(1);
            cartStore.addToCart(2);
            cartStore.addToCart(2);

            expect(cartStore.totalPrice).toBe(2000);
        });
    });

    describe('isCartValid', () => {
        test('корзина валидна, если сумма >= 1000', () => {
            cartStore.addToCart(1);
            expect(cartStore.isCartValid).toBe(true);
        });

        test('корзина не валидна, если сумма < 1000', () => {
            const cheapProduct = { id: 3, name: 'Дешевый', price: 500, stock: 1 };
            productStore.products.set(3, cheapProduct);
            cartStore.addToCart(3);
            expect(cartStore.isCartValid).toBe(false);
        });
    });

    describe('loadCart', () => {
        test('загружает корзину из AsyncStorage', async () => {
            const mockItems = JSON.stringify([[1, 2]]);
            const mockProducts = JSON.stringify([[1, { id: 1, name: 'Тестовый товар', price: 1000, stock: 5 }]]);

            (AsyncStorage.getItem as jest.Mock)
                .mockResolvedValueOnce(mockItems)
                .mockResolvedValueOnce(mockProducts);

            await cartStore.loadCart();

            expect(cartStore.items.get(1)).toBe(2);
            expect(cartStore.savedProducts.get(1)).toBeDefined();
            expect(cartStore.totalPrice).toBe(2000);
            expect(cartStore.loading).toBe(false);
        });

        test('обрабатывает ошибку загрузки', async () => {
            (AsyncStorage.getItem as jest.Mock).mockRejectedValue(new Error('Storage error'));
            await cartStore.loadCart();
            expect(cartStore.items.size).toBe(0);
            expect(cartStore.loading).toBe(false);
        });
    });

    describe('clearCart', () => {
        test('очищает корзину', () => {
            cartStore.addToCart(1);
            cartStore.clearCart();
            expect(cartStore.items.size).toBe(0);
            expect(cartStore.savedProducts.size).toBe(0);
            expect(cartStore.totalPrice).toBe(0);
            expect(AsyncStorage.setItem).toHaveBeenCalled();
        });
    });
});