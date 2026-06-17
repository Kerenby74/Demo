import React, { useEffect } from 'react';
import { View, StyleSheet, Platform } from 'react-native';
import { FlashList } from '@shopify/flash-list';
import { observer } from 'mobx-react-lite';
import { useProducts } from '../hooks/useProducts';
import { useCart } from '../../../cart/presentation/hooks/useCart';
import ProductCard from '../components/ProductCard';
import { Product } from '../../domain/productModel';
import { Loader } from '../../../../shared/ui/Loader';
import { ErrorView } from '../../../../shared/ui/ErrorView';
import { commonStyles } from '../../../../shared/styles';

const ProductListScreen = observer(() => {
    const { products, loading, loadingMore, error, loadProducts, loadMore } = useProducts();
    const { loadCart } = useCart();

    useEffect(() => {
        const loadData = async () => {
            await loadProducts();
            await loadCart();
        };
        loadData();
    }, [loadCart, loadProducts]);

    if (loading) return <Loader />;
    if (error) return <ErrorView message={error} onRetry={loadProducts} />;

    const filteredProducts = products.filter(
        (p): p is Product => p != null && p.id != null
    );

    return (
        <View style={[commonStyles.pageContainer, styles.container]}>
            <FlashList
                data={filteredProducts}
                keyExtractor={(item) => item.id.toString()}
                renderItem={({ item }) => <ProductCard product={item} />}
                numColumns={2}
                showsVerticalScrollIndicator
                removeClippedSubviews={Platform.OS === 'android'}
                onEndReached={loadMore}
                onEndReachedThreshold={0.5}
                ListFooterComponent={
                    loadingMore ? <Loader size="small" message="Загрузка ещё..." /> : null
                }
                contentContainerStyle={styles.listContent}
            />
        </View>
    );
});

const styles = StyleSheet.create({
    container: {
        paddingBottom: 0,
    },
    columnWrapper: {
        justifyContent: 'space-between',
    },
    listContent: {
        paddingBottom: 80,
    },
});

export default ProductListScreen;