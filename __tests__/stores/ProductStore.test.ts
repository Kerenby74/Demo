import { ProductStore } from '../../src/features/products/data/stores/productStore';
import { productsApi } from '../../src/features/products/data/api/productsApi';
import { RootStore } from '../../src/stores/RootStore';

jest.mock('../../src/features/products/data/api/productsApi');

describe('ProductStore', () => {
    let productStore: ProductStore;

    beforeEach(() => {
        const rootStore = new RootStore();
        productStore = rootStore.productStore;
        productStore.products.clear();
        productStore.loading = false;
        productStore.hasMore = true;
        productStore.page = 1;
        productStore.error = null;
        jest.clearAllMocks();
        (productsApi.getProductsList as jest.Mock).mockReset();
    });

    describe('loadProducts', () => {
        test('загружает первую страницу товаров', async () => {
            const mockItems = [
                { id: 1, name: 'Товар 1', price: 100, stock: 10 },
                { id: 2, name: 'Товар 2', price: 200, stock: 20 },
            ];
            (productsApi.getProductsList as jest.Mock).mockResolvedValue({
                items: mockItems,
                hasMore: true,
                total: 100,
            });

            await productStore.loadProducts();

            expect(productStore.loading).toBe(false);
            expect(productStore.products.size).toBe(2);
            expect(productStore.products.get(1)).toEqual(mockItems[0]);
            expect(productStore.hasMore).toBe(true);
            expect(productStore.page).toBe(1);
        });

        test('обрабатывает ошибку загрузки', async () => {
            (productsApi.getProductsList as jest.Mock).mockRejectedValue(new Error('Network error'));

            await productStore.loadProducts();

            expect(productStore.loading).toBe(false);
            expect(productStore.error).toBe('Не удалось загрузить товары. Проверьте соединение.');
            expect(productStore.products.size).toBe(0);
        });

        test('не загружает, если уже идет загрузка', async () => {
            productStore.loading = true;
            await productStore.loadProducts();
            expect(productsApi.getProductsList).not.toHaveBeenCalled();
        });
    });

    describe('loadMore', () => {
        test('загружает следующую страницу', async () => {
            const mockItems1 = [{ id: 1, name: 'Товар 1', price: 100, stock: 10 }];
            const mockItems2 = [{ id: 2, name: 'Товар 2', price: 200, stock: 20 }];

            (productsApi.getProductsList as jest.Mock)
                .mockResolvedValueOnce({ items: mockItems1, hasMore: true })
                .mockResolvedValueOnce({ items: mockItems2, hasMore: false });

            await productStore.loadProducts();
            await productStore.loadMore();

            expect(productStore.products.size).toBe(2);
            expect(productStore.hasMore).toBe(false);
            expect(productStore.page).toBe(2);
        });

        test('не загружает, если hasMore = false', async () => {
            productStore.hasMore = false;
            await productStore.loadMore();
            expect(productsApi.getProductsList).not.toHaveBeenCalled();
        });

        test('не загружает, если уже идет загрузка', async () => {
            productStore.loadingMore = true;
            await productStore.loadMore();
            expect(productsApi.getProductsList).not.toHaveBeenCalled();
        });
    });

    describe('getProductById', () => {
        test('возвращает товар по id', () => {
            const product = { id: 1, name: 'Товар 1', price: 100, stock: 10 };
            productStore.products.set(1, product);
            expect(productStore.getProductById(1)).toEqual(product);
        });

        test('возвращает undefined, если товар не найден', () => {
            expect(productStore.getProductById(999)).toBeUndefined();
        });
    });

    describe('productsArray', () => {
        test('возвращает массив товаров', () => {
            productStore.products.set(1, { id: 1, name: 'Товар 1', price: 100, stock: 10 });
            productStore.products.set(2, { id: 2, name: 'Товар 2', price: 200, stock: 20 });

            expect(productStore.productsArray).toHaveLength(2);
            expect(productStore.productsArray[0].id).toBe(1);
            expect(productStore.productsArray[1].id).toBe(2);
        });
    });
});