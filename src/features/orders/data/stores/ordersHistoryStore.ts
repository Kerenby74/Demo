import { makeAutoObservable, runInAction } from 'mobx';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { STORAGE_KEYS } from '../../../../shared/constants/storageKeys';

export interface OrderHistoryItem {
    id: string;
    items: { productId: number; quantity: number; name: string; price: number }[];
    options: string[];
    total: number;
    createdAt: number;
    status: 'pending' | 'completed' | 'cancelled';
}

export class OrdersHistoryStore {
    orders: OrderHistoryItem[] = [];
    loading = false;

    constructor() {
        makeAutoObservable(this);
        this.loadOrders();
    }

    async loadOrders() {
        this.loading = true;
        try {
            const stored = await AsyncStorage.getItem(STORAGE_KEYS.ORDERS_HISTORY);
            if (stored) {
                const parsed = JSON.parse(stored);
                runInAction(() => {
                    this.orders = parsed;
                });
            }
        } catch (error) {
            console.error('Failed to load orders history:', error);
        } finally {
            runInAction(() => {
                this.loading = false;
            });
        }
    }

    async addOrder(order: Omit<OrderHistoryItem, 'id' | 'createdAt' | 'status'>) {
        const newOrder: OrderHistoryItem = {
            ...order,
            id: Date.now().toString(),
            createdAt: Date.now(),
            status: 'completed',
        };
        runInAction(() => {
            this.orders = [newOrder, ...this.orders];
        });
        await this.saveOrders();
        return newOrder;
    }

    private async saveOrders() {
        try {
            await AsyncStorage.setItem(STORAGE_KEYS.ORDERS_HISTORY, JSON.stringify(this.orders));
        } catch (error) {
            console.error('Failed to save orders history:', error);
        }
    }

    clearOrders() {
        runInAction(() => {
            this.orders = [];
        });
        this.saveOrders();
    }
}