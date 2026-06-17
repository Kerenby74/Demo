import { makeAutoObservable, runInAction } from 'mobx';
import { RootStore } from '../../../../stores/RootStore.ts';
import type { Product } from '../../domain/productModel.ts';
import { productsApi } from '../api/productsApi.ts';

export class ProductStore {
    products: Map<number, Product> = new Map();
    loading = false;
    loadingMore = false;
    hasMore = true;
    page = 1;
    limit = 20;
    rootStore: RootStore;
    error: string | null = null;

    constructor(rootStore: RootStore) {
        this.rootStore = rootStore;
        makeAutoObservable(this);
    }

    /**
     * Первая загрузка товаров (сброс пагинации)
     */
    async loadProducts() {
        if (this.loading) return;
        this.loading = true;
        this.error = null;
        this.page = 1;
        this.hasMore = true;

        try {
            const { items, hasMore } = await productsApi.getProductsList(this.page, this.limit);
            runInAction(() => {
                this.products = new Map(items.map(item => [item.id, item]));
                this.hasMore = hasMore;
                this.loading = false;
            });
            console.log(`[ProductStore] Loaded ${items.length} products`);
        } catch (error) {
            runInAction(() => {
                this.loading = false;
                this.error = 'Не удалось загрузить товары. Проверьте соединение.';
            });
            console.error('[ProductStore] Failed to load products:', error);
        }
    }

    /**
     * Подгрузка следующей страницы
     */
    async loadMore() {
        if (this.loadingMore || !this.hasMore) return;
        this.loadingMore = true;
        const nextPage = this.page + 1;

        try {
            const { items, hasMore } = await productsApi.getProductsList(nextPage, this.limit);
            runInAction(() => {
                // Добавляем только валидные товары
                for (const product of items) {
                    if (product && product.id != null) {
                        this.products.set(product.id, product);
                    }
                }
                this.hasMore = hasMore;
                this.page = nextPage;
                this.loadingMore = false;
            });
            console.log(`[ProductStore] Loaded ${items.length} more products (page ${nextPage})`);
        } catch (error) {
            runInAction(() => {
                this.loadingMore = false;
                console.error('[ProductStore] Failed to load more products:', error);
            });
        }
    }

    /**
     * Получить товар по id (из основного списка)
     */
    getProductById(id: number): Product | undefined {
        return this.products.get(id);
    }

    /**
     * Массив всех загруженных товаров (для рендеринга в списке)
     */
    get productsArray(): Product[] {
        return Array.from(this.products.values());
    }
}