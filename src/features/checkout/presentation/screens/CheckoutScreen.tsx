import React from 'react';
import { View, Text, Alert, ScrollView, StyleSheet } from 'react-native';
import { observer } from 'mobx-react-lite';
import { useNavigation } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';
import { useOrder } from '../hooks/useOrder';
import { useCart } from '../../../cart/presentation/hooks/useCart';
import { useOptions } from '../../../options/presentation/hooks/useOptions';
import { useStore } from '../../../../stores/StoreContext';
import { formatPrice } from '../../../../shared/utils/formatters';
import { CartStackParamList } from '../../../../navigation/BottomTabNavigator';
import { EmptyState } from '../../../../shared/ui/EmptyState';
import { Loader } from '../../../../shared/ui/Loader';
import { PrimaryButton } from '../../../../shared/ui/PrimaryButton';
import { colors, typography, spacing, commonStyles } from '../../../../shared/styles';

const CheckoutScreen = observer(() => {
    const { items, totalPrice, clearCart } = useCart();
    const { selectedOptions } = useOptions();
    const { loading, submitOrder } = useOrder();
    const { ordersHistoryStore } = useStore();
    const navigation = useNavigation<StackNavigationProp<CartStackParamList>>();

    const handleSubmit = async () => {
        const result = await submitOrder();
        if (result.success) {
            // Сохраняем заказ в историю
            const orderData = {
                items: items.map((item) => ({
                    productId: item.product.id,
                    quantity: item.quantity,
                    name: item.product.name,
                    price: item.product.price,
                })),
                options: selectedOptions.map((opt) => opt.id),
                total: totalPrice,
            };
            await ordersHistoryStore.addOrder(orderData);

            Alert.alert('Успех', 'Заказ оформлен!', [
                {
                    text: 'OK',
                    onPress: () => {
                        clearCart();
                        navigation.navigate('CartMain');
                    },
                },
            ]);
        } else {
            Alert.alert('Ошибка', result.error);
        }
    };

    if (loading) {
        return <Loader message="Оформление заказа..." />;
    }

    if (!items || items.length === 0) {
        return <EmptyState message="Корзина пуста. Добавьте товары." />;
    }

    return (
        <View style={[commonStyles.pageContainer, styles.container]}>
            <ScrollView
                style={styles.scrollView}
                contentContainerStyle={styles.scrollContent}
                showsVerticalScrollIndicator={false}
            >
                <View style={styles.content}>
                    <Text style={styles.title}>Подтверждение заказа</Text>
                    {items.map((item) => {
                        if (!item || !item.product) return null;
                        const { product, quantity } = item;
                        return (
                            <View key={product.id} style={styles.item}>
                                <Text style={styles.itemText}>
                                    {product.name} x{quantity}
                                </Text>
                                <Text style={styles.itemPrice}>
                                    {formatPrice(product.price * quantity)}
                                </Text>
                            </View>
                        );
                    })}
                    <Text style={styles.total}>Итого: {formatPrice(totalPrice)}</Text>
                    <Text style={styles.optionsTitle}>Выбранные опции:</Text>
                    {selectedOptions.map((opt) => (
                        <Text key={opt.id} style={styles.optionText}>- {opt.title}</Text>
                    ))}
                    <View style={{ height: spacing.lg }} />
                </View>
            </ScrollView>

            <View style={commonStyles.footer}>
                <PrimaryButton
                    title={loading ? 'Оформляем...' : 'Подтвердить заказ'}
                    onPress={handleSubmit}
                    disabled={loading}
                    loading={loading}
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
    scrollView: {
        flex: 1,
    },
    scrollContent: {
        flexGrow: 1,
    },
    content: {
        paddingHorizontal: spacing.lg,
        paddingBottom: spacing.md,
    },
    title: {
        ...typography.h2Medium,
        color: colors.text.basic,
        marginBottom: spacing.lg,
        marginTop: spacing.lg,
    },
    item: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        paddingVertical: spacing.sm,
        borderBottomWidth: 1,
        borderColor: colors.secondary.borderColor,
    },
    itemText: {
        ...typography.text1Regular,
        color: colors.text.basic,
    },
    itemPrice: {
        ...typography.text1Medium,
        color: colors.text.basic,
    },
    total: {
        ...typography.h3Bold,
        color: colors.text.basic,
        marginTop: spacing.lg,
        marginBottom: spacing.sm,
    },
    optionsTitle: {
        ...typography.h4Semibold,
        color: colors.text.basic,
        marginTop: spacing.md,
        marginBottom: spacing.xs,
    },
    optionText: {
        ...typography.text2Regular,
        color: colors.text.basic,
        marginBottom: spacing.xs,
    },
});

export default CheckoutScreen;