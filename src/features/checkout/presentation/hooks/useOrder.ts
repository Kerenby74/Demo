import { useStore } from '../../../../stores/StoreContext';

export const useOrder = () => {
    const { orderStore } = useStore();

    return {
        loading: orderStore.loading,
        error: orderStore.error,
        submitOrder: orderStore.submitOrderFromCart.bind(orderStore),
    };
};