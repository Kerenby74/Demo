import { ProductStore } from '../features/products/data/stores/productStore.ts';
import { CartStore } from '../features/cart/data/stores/cartStore.ts';
import { OptionsStore } from '../features/options/data/stores/optionsStore.ts';
import { AnalyticsStore } from '../features/analytics/data/stores/analyticsStore.ts';
import { OrderStore } from '../features/checkout/data/stores/orderStore.ts';
import { OrdersHistoryStore } from '../features/orders/data/stores/ordersHistoryStore.ts';

export class RootStore {
    productStore: ProductStore;
    cartStore: CartStore;
    optionsStore: OptionsStore;
    analyticsStore: AnalyticsStore;
    orderStore: OrderStore;
    ordersHistoryStore: OrdersHistoryStore;

    constructor() {
        this.productStore = new ProductStore(this);
        this.cartStore = new CartStore(this);
        this.optionsStore = new OptionsStore(this);
        this.analyticsStore = new AnalyticsStore(this);
        this.orderStore = new OrderStore(this);
        this.ordersHistoryStore = new OrdersHistoryStore();
    }
}

export const rootStore = new RootStore();