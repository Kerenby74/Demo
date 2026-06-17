import { useCallback } from 'react';
import { useStore } from '../../../../stores/StoreContext';

export const useCart = () => {
    const { cartStore } = useStore();

    const loadCart = useCallback(async () => {
        await cartStore.loadCart();
    }, [cartStore]);

    return {
        items: cartStore.cartItemsWithProducts,
        totalPrice: cartStore.totalPrice,
        isCartValid: cartStore.isCartValid,
        hasUnavailableItems: cartStore.hasUnavailableItems,
        isEmpty: cartStore.items.size === 0,
        addToCart: cartStore.addToCart.bind(cartStore),
        removeFromCart: cartStore.removeFromCart.bind(cartStore),
        updateQuantity: cartStore.updateQuantity.bind(cartStore),
        getQuantity: cartStore.getQuantity.bind(cartStore),
        clearCart: cartStore.clearCart.bind(cartStore),
        loadCart,
    };
};