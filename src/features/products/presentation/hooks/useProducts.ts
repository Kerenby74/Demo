import { useCallback } from 'react';
import { useStore } from '../../../../stores/StoreContext';

export const useProducts = () => {
    const { productStore } = useStore();

    const loadProducts = useCallback(async () => {
        await productStore.loadProducts();
    }, [productStore]);

    const loadMore = useCallback(() => {
        productStore.loadMore();
    }, [productStore]);

    return {
        products: productStore.productsArray,
        loading: productStore.loading,
        loadingMore: productStore.loadingMore,
        error: productStore.error,
        loadProducts,
        loadMore,
        getProductById: productStore.getProductById.bind(productStore),
    };
};