import React from 'react';
import { View, Text, Image, StyleSheet, TouchableOpacity } from 'react-native';
import { observer } from 'mobx-react-lite';
import { useCart } from '../../../cart/presentation/hooks/useCart';
import { Product } from '../../domain/productModel';
import { formatPrice } from '../../../../shared/utils/formatters';
import { colors, typography, spacing } from '../../../../shared/styles';

interface Props {
    product: Product;
}

const ProductCard = observer(({ product }: Props) => {
    const { getQuantity, addToCart, updateQuantity } = useCart();

    if (!product) return null;

    const quantity = getQuantity(product.id);
    const imageUrl = `https://picsum.photos/seed/${product.id}/200/200`;

    const handleIncrement = () => {
        updateQuantity(product.id, quantity + 1);
    };

    const handleDecrement = () => {
        if (quantity > 1) {
            updateQuantity(product.id, quantity - 1);
        } else {
            updateQuantity(product.id, 0);
        }
    };

    return (
        <View style={styles.card}>
            <Image source={{ uri: imageUrl }} style={styles.image} />
            <View style={styles.content}>
                <Text style={styles.name} numberOfLines={2}>{product.name}</Text>
                <Text style={styles.price}>{formatPrice(product.price)}</Text>
                <View style={styles.row}>
                    {quantity === 0 ? (
                        <TouchableOpacity
                            style={styles.addButton}
                            onPress={() => addToCart(product.id)}
                            activeOpacity={0.7}
                        >
                            <Text style={styles.addButtonText}>В корзину</Text>
                        </TouchableOpacity>
                    ) : (
                        <View style={styles.counterContainer}>
                            <TouchableOpacity
                                style={styles.counterButton}
                                onPress={handleDecrement}
                            >
                                <Text style={styles.counterButtonText}>−</Text>
                            </TouchableOpacity>
                            <Text style={styles.quantity}>{quantity}</Text>
                            <TouchableOpacity
                                style={styles.counterButton}
                                onPress={handleIncrement}
                            >
                                <Text style={styles.counterButtonText}>+</Text>
                            </TouchableOpacity>
                        </View>
                    )}
                </View>
            </View>
        </View>
    );
});

const styles = StyleSheet.create({
    card: {
        flex: 1,
        backgroundColor: colors.container.white,
        borderRadius: 12,
        margin: spacing.sm,
        overflow: 'hidden',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
        elevation: 3,
    },
    image: {
        width: '100%',
        height: 150,
        resizeMode: 'cover',
    },
    content: {
        padding: spacing.md,
        flex: 1,
        justifyContent: 'space-between',
    },
    name: {
        ...typography.text1Medium,
        color: colors.text.basic,
        marginBottom: spacing.xs,
    },
    price: {
        ...typography.text2Medium,
        color: colors.primary.accent,
        marginBottom: spacing.sm,
    },
    row: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'flex-start',
        height: 36,
    },
    addButton: {
        backgroundColor: colors.primary.accent,
        paddingHorizontal: spacing.md,
        height: 36,
        borderRadius: 8,
        justifyContent: 'center',
        alignItems: 'center',
    },
    addButtonText: {
        ...typography.text2Medium,
        color: colors.text.white,
    },
    counterContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: colors.secondary.background,
        borderRadius: 8,
        paddingVertical: 2,
        paddingHorizontal: 4,
        height: 36,
    },
    counterButton: {
        width: 28,
        height: 28,
        borderRadius: 14,
        backgroundColor: colors.primary.accent,
        justifyContent: 'center',
        alignItems: 'center',
    },
    counterButtonText: {
        ...typography.text2Semibold,
        color: colors.container.white,
        fontSize: 18,
        lineHeight: 22,
    },
    quantity: {
        ...typography.text2Medium,
        color: colors.text.basic,
        marginHorizontal: spacing.md,
        minWidth: 20,
        textAlign: 'center',
    },
});

export default ProductCard;