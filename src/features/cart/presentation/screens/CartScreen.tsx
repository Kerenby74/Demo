import React from 'react';
import { View, Text, FlatList, TouchableOpacity, Image, StyleSheet } from 'react-native';
import { observer } from 'mobx-react-lite';
import { useNavigation } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';
import Icon from 'react-native-vector-icons/Ionicons';

import { useStore } from '../../../../stores/StoreContext';
import { formatPrice } from '../../../../shared/utils/formatters';
import { Product } from '../../../products/domain/productModel';
import { EmptyState } from '../../../../shared/ui/EmptyState';
import { Loader } from '../../../../shared/ui/Loader';
import { PrimaryButton } from '../../../../shared/ui/PrimaryButton';
import { colors, typography, spacing, commonStyles } from '../../../../shared/styles';
import { CartStackParamList } from '../../../../navigation/BottomTabNavigator';

const CartScreen = observer(() => {
    const { cartStore } = useStore();
    const navigation = useNavigation<StackNavigationProp<CartStackParamList>>();

    if (!cartStore || typeof cartStore.cartItemsWithProducts === 'undefined') {
        return <Loader message="Загрузка корзины..." />;
    }

    const data = cartStore.cartItemsWithProducts;
    const isEmpty = data.length === 0;
    const hasUnavailable = cartStore.hasUnavailableItems;

    const renderItem = ({ item }: { item: { product: Product; quantity: number } }) => {
        if (!item || !item.product) {
            return null;
        }

        const { product, quantity } = item;
        const isAvailable = !!cartStore.rootStore.productStore.getProductById(product.id);
        const imageUrl = `https://picsum.photos/seed/${product.id}/200/200`;

        return (
            <View style={[styles.cartItem, !isAvailable && styles.unavailableItem]}>
                <Image source={{ uri: imageUrl }} style={[styles.image, !isAvailable && styles.unavailableImage]} />
                <View style={styles.infoContainer}>
                    <View style={styles.nameRow}>
                        <Text style={[styles.name, !isAvailable && styles.unavailableName]} numberOfLines={2}>
                            {product.name}
                        </Text>
                        {!isAvailable && (
                            <Icon name="alert-circle-outline" size={20} color={colors.text.red} style={styles.warningIcon} />
                        )}
                    </View>
                    {!isAvailable && (
                        <Text style={styles.unavailableLabel}>Товар временно недоступен</Text>
                    )}
                    <Text style={[styles.price, !isAvailable && styles.unavailableText]}>
                        {formatPrice(product.price)}
                    </Text>
                    <View style={styles.actionsRow}>
                        {isAvailable ? (
                            <View style={styles.counterContainer}>
                                <TouchableOpacity
                                    style={styles.counterButton}
                                    onPress={() => cartStore.updateQuantity(product.id, quantity - 1)}
                                >
                                    <Text style={styles.counterButtonText}>−</Text>
                                </TouchableOpacity>
                                <Text style={styles.quantity}>{quantity}</Text>
                                <TouchableOpacity
                                    style={styles.counterButton}
                                    onPress={() => cartStore.updateQuantity(product.id, quantity + 1)}
                                >
                                    <Text style={styles.counterButtonText}>+</Text>
                                </TouchableOpacity>
                            </View>
                        ) : (
                            <Text style={[styles.quantity, styles.unavailableText]}>×{quantity}</Text>
                        )}
                        <TouchableOpacity
                            style={styles.removeButton}
                            onPress={() => cartStore.removeFromCart(product.id)}
                        >
                            <Icon name="trash-outline" size={22} color={colors.text.red} />
                        </TouchableOpacity>
                    </View>
                </View>
            </View>
        );
    };

    if (isEmpty) {
        return <EmptyState message="Корзина пуста" />;
    }

    return (
        <View style={[commonStyles.pageContainer, styles.container]}>
            <FlatList
                data={data}
                keyExtractor={(item, index) => {
                    if (item && item.product && item.product.id != null) {
                        return item.product.id.toString();
                    }
                    return `fallback-${index}`;
                }}
                renderItem={renderItem}
                ListEmptyComponent={<EmptyState message="Корзина пуста" />}
                contentContainerStyle={styles.listContent}
            />
            <View style={commonStyles.footer}>
                <Text style={styles.total}>Итого: {formatPrice(cartStore.totalPrice)}</Text>
                {!cartStore.isCartValid && (
                    <Text style={styles.warning}>Минимальная сумма заказа 1000₽</Text>
                )}
                {hasUnavailable && (
                    <View style={styles.unavailableWarningContainer}>
                        <Icon name="alert-circle" size={18} color={colors.text.red} />
                        <Text style={styles.unavailableWarningText}>
                            В корзине есть недоступные товары. Удалите их, чтобы продолжить.
                        </Text>
                    </View>
                )}
                <PrimaryButton
                    title="Выбрать опции доставки"
                    onPress={() => navigation.navigate('Options')}
                    disabled={isEmpty || hasUnavailable}
                />
            </View>
        </View>
    );
});

const styles = StyleSheet.create({
    container: {
        flex: 1,
        padding: 0,
    },
    listContent: {
        paddingHorizontal: 0,
        paddingBottom: 80,
    },
    cartItem: {
        flexDirection: 'row',
        backgroundColor: colors.container.white,
        borderRadius: 12,
        marginVertical: spacing.sm,
        marginHorizontal: spacing.xs,
        padding: spacing.md,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
        elevation: 3,
        alignItems: 'center',
    },
    unavailableItem: {
        backgroundColor: colors.secondary.disabled,
        borderWidth: 1,
        borderColor: colors.text.red,
        opacity: 0.8,
    },
    unavailableImage: {
        opacity: 0.5,
    },
    image: {
        width: 80,
        height: 80,
        borderRadius: 8,
        resizeMode: 'cover',
        marginRight: spacing.md,
    },
    infoContainer: {
        flex: 1,
    },
    nameRow: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: spacing.xs,
    },
    name: {
        ...typography.text1Medium,
        color: colors.text.basic,
        flex: 1,
    },
    unavailableName: {
        textDecorationLine: 'line-through',
        color: colors.text.notActive,
    },
    warningIcon: {
        marginLeft: spacing.sm,
    },
    unavailableLabel: {
        ...typography.text3Regular,
        color: colors.text.red,
        marginBottom: spacing.xs,
    },
    price: {
        ...typography.text2Medium,
        color: colors.primary.accent,
        marginBottom: spacing.sm,
    },
    unavailableText: {
        color: colors.text.notActive,
    },
    actionsRow: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
    },
    counterContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: colors.secondary.background,
        borderRadius: 8,
        paddingVertical: 2,
        paddingHorizontal: 4,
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
    removeButton: {
        padding: 4,
        justifyContent: 'center',
        alignItems: 'center',
    },
    total: {
        ...typography.h3Bold,
        color: colors.text.basic,
        marginBottom: spacing.sm,
    },
    warning: {
        ...typography.text2Regular,
        color: colors.text.red,
        marginBottom: spacing.sm,
    },
    unavailableWarningContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#FFEEEE',
        padding: spacing.sm,
        borderRadius: 8,
        marginBottom: spacing.sm,
    },
    unavailableWarningText: {
        ...typography.text2Regular,
        color: colors.text.red,
        marginLeft: spacing.sm,
        flex: 1,
    },
});

export default CartScreen;