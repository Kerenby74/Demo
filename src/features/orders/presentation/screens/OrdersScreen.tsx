import React from 'react';
import { View, Text, FlatList, StyleSheet } from 'react-native';
import { observer } from 'mobx-react-lite';
import { useStore } from '../../../../stores/StoreContext';
import { formatPrice } from '../../../../shared/utils/formatters';
import { colors, typography, spacing, commonStyles } from '../../../../shared/styles';

const OrdersScreen = observer(() => {
    const { ordersHistoryStore } = useStore();
    const orders = ordersHistoryStore.orders;

    const formatDate = (timestamp: number) => {
        const date = new Date(timestamp);
        return date.toLocaleDateString('ru-RU', {
            day: '2-digit',
            month: '2-digit',
            year: 'numeric',
            hour: '2-digit',
            minute: '2-digit',
        });
    };

    const renderItem = ({ item }: { item: any }) => {
        return (
            <View style={styles.orderCard}>
                <View style={styles.orderHeader}>
                    <Text style={styles.orderId}>Заказ #{item.id.slice(-6)}</Text>
                    <Text style={styles.orderDate}>{formatDate(item.createdAt)}</Text>
                </View>
                <Text style={styles.orderItems}>
                    {item.items.map((i: any) => `${i.name} ×${i.quantity}`).join(', ')}
                </Text>
                <Text style={styles.orderTotal}>Итого: {formatPrice(item.total)}</Text>
                <View style={styles.statusBadge}>
                    <Text style={styles.statusText}>✓ Выполнен</Text>
                </View>
            </View>
        );
    };

    if (orders.length === 0) {
        return (
            <View style={[commonStyles.pageContainer, styles.emptyContainer]}>
                <Text style={typography.h2Medium}>Заказы</Text>
                <Text style={styles.emptyText}>У вас пока нет заказов</Text>
            </View>
        );
    }

    return (
        <View style={[commonStyles.pageContainer, styles.container]}>
            <Text style={styles.header}>Заказы</Text>
            <FlatList
                data={orders}
                keyExtractor={(item) => item.id}
                renderItem={renderItem}
                contentContainerStyle={styles.listContent}
                showsVerticalScrollIndicator={false}
            />
        </View>
    );
});

const styles = StyleSheet.create({
    container: {
        flex: 1,
        padding: 0,
    },
    header: {
        ...typography.h2Medium,
        color: colors.text.basic,
        marginTop: spacing.lg,
        marginBottom: spacing.md,
        paddingHorizontal: spacing.lg,
    },
    listContent: {
        paddingHorizontal: spacing.lg,
        paddingBottom: 80,
    },
    emptyContainer: {
        justifyContent: 'center',
        alignItems: 'center',
    },
    emptyText: {
        ...typography.text1Regular,
        color: colors.text.notActive,
        marginTop: 20,
    },
    orderCard: {
        backgroundColor: colors.container.white,
        borderRadius: 12,
        padding: spacing.md,
        marginVertical: spacing.sm,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
        elevation: 3,
    },
    orderHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginBottom: spacing.xs,
    },
    orderId: {
        ...typography.text2Semibold,
        color: colors.text.basic,
    },
    orderDate: {
        ...typography.text3Regular,
        color: colors.text.notActive,
    },
    orderItems: {
        ...typography.text2Regular,
        color: colors.text.basic,
        marginBottom: spacing.xs,
    },
    orderTotal: {
        ...typography.text2Medium,
        color: colors.primary.accent,
        marginBottom: spacing.sm,
    },
    statusBadge: {
        alignSelf: 'flex-start',
        backgroundColor: '#E8F5E9',
        paddingHorizontal: spacing.sm,
        paddingVertical: spacing.xs,
        borderRadius: 4,
    },
    statusText: {
        ...typography.text3Regular,
        color: '#2E7D32',
    },
});

export default OrdersScreen;