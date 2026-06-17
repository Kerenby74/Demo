import { makeAutoObservable, runInAction } from 'mobx';
import { RootStore } from '../../../../stores/RootStore.ts';
import { submitOrder } from '../api/orderApi.ts';

export class OrderStore {
    rootStore: RootStore;
    loading = false;
    error: string | null = null;

    constructor(rootStore: RootStore) {
        this.rootStore = rootStore;
        makeAutoObservable(this);
    }

    async submitOrderFromCart() {
        const { cartStore, optionsStore } = this.rootStore;

        // Проверяем, что корзина не пуста
        if (cartStore.cartItemsWithProducts.length === 0) {
            runInAction(() => {
                this.error = 'Корзина пуста';
            });
            return { success: false, error: 'Корзина пуста' };
        }

        // Проверяем минимальную сумму
        if (!cartStore.isCartValid) {
            runInAction(() => {
                this.error = 'Минимальная сумма заказа 1000₽';
            });
            return { success: false, error: 'Минимальная сумма заказа 1000₽' };
        }

        this.loading = true;
        this.error = null;

        try {
            const items = cartStore.cartItemsWithProducts.map(item => ({
                productId: item.product.id,
                quantity: item.quantity,
            }));

            const orderData = {
                items,
                options: optionsStore.selectedOptionIds,
                total: cartStore.totalPrice,
            };

            const result = await submitOrder(orderData);

            runInAction(() => {
                this.loading = false;
                if (!result.success) {
                    this.error = result.error || 'Неизвестная ошибка';
                }
            });

            return result;
        } catch (error) {
            runInAction(() => {
                this.loading = false;
                this.error = 'Ошибка сети при оформлении заказа';
            });
            console.error('Order submission error:', error);
            return { success: false, error: 'Ошибка сети при оформлении заказа' };
        }
    }

    reset() {
        this.loading = false;
        this.error = null;
    }
}