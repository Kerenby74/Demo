// Мокаем AsyncStorage с методом clear
jest.mock('@react-native-async-storage/async-storage', () => {
    let storage = {};
    return {
        setItem: jest.fn((key, value) => {
            storage[key] = value;
            return Promise.resolve();
        }),
        getItem: jest.fn((key) => {
            return Promise.resolve(storage[key] || null);
        }),
        removeItem: jest.fn((key) => {
            delete storage[key];
            return Promise.resolve();
        }),
        clear: jest.fn(() => {
            storage = {};
            return Promise.resolve();
        }),
        getAllKeys: jest.fn(() => Promise.resolve(Object.keys(storage))),
    };
});

// Мокаем Alert
jest.mock('react-native', () => ({
    Alert: { alert: jest.fn() },
}), { virtual: true });

// Мокаем analyticsApi
jest.mock('./src/features/analytics/data/api/analyticsApi', () => ({
    sendAnalyticsEvent: jest.fn().mockResolvedValue({ success: true }),
}));

// Отключаем реакции AnalyticsStore в тестах
jest.mock('./src/features/analytics/data/stores/analyticsStore', () => {
    const { AnalyticsStore } = jest.requireActual('./src/features/analytics/data/stores/analyticsStore');
    return {
        AnalyticsStore: jest.fn().mockImplementation((rootStore) => {
            const instance = new AnalyticsStore(rootStore);
            // Заглушаем методы, которые могут запускать асинхронные операции
            instance.setupReactions = jest.fn();
            instance.loadPendingEvents = jest.fn().mockResolvedValue(undefined);
            instance.sendEvent = jest.fn().mockResolvedValue(undefined);
            instance.processQueue = jest.fn().mockResolvedValue(undefined);
            instance.trackChange = jest.fn();
            return instance;
        }),
    };
});

// Очищаем хранилище после каждого теста
afterEach(() => {
    const AsyncStorage = require('@react-native-async-storage/async-storage');
    AsyncStorage.clear();
});