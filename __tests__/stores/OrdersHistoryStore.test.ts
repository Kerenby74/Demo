import { OrdersHistoryStore } from '../../src/features/orders/data/stores/ordersHistoryStore';
import AsyncStorage from '@react-native-async-storage/async-storage';

describe('OrdersHistoryStore', () => {
    let ordersStore: OrdersHistoryStore;

    beforeEach(() => {
        // 1. Сначала сбрасываем моки и задаём значение по умолчанию
        (AsyncStorage.getItem as jest.Mock).mockReset();
        (AsyncStorage.setItem as jest.Mock).mockReset();
        (AsyncStorage.getItem as jest.Mock).mockResolvedValue(null);
        jest.clearAllMocks();

        // 2. Теперь создаём стор – конструктор использует уже переопределённый мок
        ordersStore = new OrdersHistoryStore();

        // 3. Явно очищаем массив, если вдруг что-то осталось
        ordersStore.orders = [];
    });

    describe('addOrder', () => {
        test('добавляет заказ в историю', async () => {
            const orderData = {
                items: [{ productId: 1, quantity: 2, name: 'Товар 1', price: 100 }],
                options: ['option1'],
                total: 200,
            };

            await ordersStore.addOrder(orderData);

            expect(ordersStore.orders).toHaveLength(1);
            const order = ordersStore.orders[0];
            expect(order.id).toBeDefined();
            expect(order.createdAt).toBeDefined();
            expect(order.status).toBe('completed');
            expect(order.total).toBe(200);
            expect(order.items[0].name).toBe('Товар 1');
        });

        test('сохраняет заказ в AsyncStorage', async () => {
            const orderData = {
                items: [{ productId: 1, quantity: 1, name: 'Товар 1', price: 100 }],
                options: [],
                total: 100,
            };

            await ordersStore.addOrder(orderData);
            expect(AsyncStorage.setItem).toHaveBeenCalledWith(
                '@orders_history',
                expect.any(String)
            );
        });
    });

    describe('loadOrders', () => {
        test('загружает заказы из AsyncStorage', async () => {
            const mockOrders = [
                {
                    id: '123',
                    items: [{ productId: 1, quantity: 1, name: 'Товар 1', price: 100 }],
                    options: [],
                    total: 100,
                    createdAt: Date.now(),
                    status: 'completed',
                },
            ];

            (AsyncStorage.getItem as jest.Mock).mockResolvedValue(JSON.stringify(mockOrders));

            await ordersStore.loadOrders();

            expect(ordersStore.orders).toEqual(mockOrders);
            expect(ordersStore.loading).toBe(false);
        });

        test('обрабатывает ошибку загрузки', async () => {
            // Переопределяем мок, чтобы он выбрасывал ошибку
            (AsyncStorage.getItem as jest.Mock).mockRejectedValue(new Error('Storage error'));

            // Перед вызовом loadOrders заказов быть не должно
            expect(ordersStore.orders).toEqual([]);

            await ordersStore.loadOrders();

            // После ошибки заказы должны остаться пустыми
            expect(ordersStore.orders).toEqual([]);
            expect(ordersStore.loading).toBe(false);
        });

        test('не падает, если данных нет', async () => {
            (AsyncStorage.getItem as jest.Mock).mockResolvedValue(null);

            await ordersStore.loadOrders();

            expect(ordersStore.orders).toEqual([]);
            expect(ordersStore.loading).toBe(false);
        });
    });

    describe('clearOrders', () => {
        test('очищает историю заказов', async () => {
            await ordersStore.addOrder({
                items: [{ productId: 1, quantity: 1, name: 'Товар 1', price: 100 }],
                options: [],
                total: 100,
            });

            expect(ordersStore.orders).toHaveLength(1);

            ordersStore.clearOrders();

            expect(ordersStore.orders).toHaveLength(0);
            expect(AsyncStorage.setItem).toHaveBeenCalledWith(
                '@orders_history',
                JSON.stringify([])
            );
        });
    });
});