import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createStackNavigator } from '@react-navigation/stack';
import { NavigatorScreenParams } from '@react-navigation/native';
import { Platform } from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';
import { observer } from 'mobx-react-lite';

import ProductListScreen from '../features/products/presentation/screens/ProductListScreen';
import CartScreen from '../features/cart/presentation/screens/CartScreen';
import OrdersScreen from '../features/orders/presentation/screens/OrdersScreen';
import OptionsScreen from '../features/options/presentation/screens/OptionsScreen';
import CheckoutScreen from '../features/checkout/presentation/screens/CheckoutScreen';

import { useStore } from '../stores/StoreContext';
import { colors, typography } from '../shared/styles';

export type CartStackParamList = {
    CartMain: undefined;
    Options: undefined;
    Checkout: undefined;
};

const CartStack = createStackNavigator<CartStackParamList>();

const CartStackScreen = () => (
    <CartStack.Navigator
        screenOptions={{
            headerStyle: {
                backgroundColor: colors.primary.accent,
            },
            headerTintColor: colors.text.white,
            headerTitleStyle: typography.h3Medium,
            headerBackTitle: ' ',
        }}
    >
        <CartStack.Screen
            name="CartMain"
            component={CartScreen}
            options={{ title: 'Корзина' }}
        />
        <CartStack.Screen
            name="Options"
            component={OptionsScreen}
            options={{ title: 'Опции доставки' }}
        />
        <CartStack.Screen
            name="Checkout"
            component={CheckoutScreen}
            options={{ title: 'Оформление заказа' }}
        />
    </CartStack.Navigator>
);

export type BottomTabParamList = {
    Shop: undefined;
    CartStack: NavigatorScreenParams<CartStackParamList>;
    Orders: undefined;
};

const Tab = createBottomTabNavigator<BottomTabParamList>();

const BottomTabNavigator = observer(() => {
    const { cartStore } = useStore();
    const totalItems = cartStore.totalItemsCount;

    return (
        <Tab.Navigator
            screenOptions={({ route }) => ({
                tabBarIcon: ({ focused, color, size }) => {
                    let iconName: string = '';
                    if (route.name === 'Shop') {
                        iconName = focused ? 'storefront' : 'storefront-outline';
                    } else if (route.name === 'CartStack') {
                        iconName = focused ? 'cart' : 'cart-outline';
                    } else if (route.name === 'Orders') {
                        iconName = focused ? 'list' : 'list-outline';
                    }
                    return <Icon name={iconName} size={size} color={color} />;
                },
                tabBarActiveTintColor: colors.primary.accent,
                tabBarInactiveTintColor: colors.text.notActive,
                tabBarStyle: {
                    backgroundColor: colors.container.white,
                    borderTopWidth: 0,
                    elevation: 8,
                    shadowColor: '#000',
                    shadowOffset: { width: 0, height: -2 },
                    shadowOpacity: 0.05,
                    shadowRadius: 4,
                    height: Platform.OS === 'ios' ? 85 : 65,
                    paddingBottom: Platform.OS === 'ios' ? 20 : 10,
                },
                tabBarLabelStyle: {
                    ...typography.textCaptionRegular,
                    marginTop: 2,
                },
                headerShown: false,
                tabBarBadge: route.name === 'CartStack' && totalItems > 0 ? totalItems : undefined,
                tabBarBadgeStyle: {
                    backgroundColor: colors.text.red,
                    color: colors.text.white,
                    fontSize: 8,
                    fontWeight: '700',
                    minWidth: 14,
                    height: 14,
                    borderRadius: 7,
                    paddingHorizontal: 4,
                    textAlign: 'center',
                    textAlignVertical: 'center',
                    lineHeight: 14,
                    includeFontPadding: false,
                },
            })}
        >
            <Tab.Screen name="Shop" component={ProductListScreen} options={{ title: 'Магазин' }} />
            <Tab.Screen name="CartStack" component={CartStackScreen} options={{ title: 'Корзина' }} />
            <Tab.Screen name="Orders" component={OrdersScreen} options={{ title: 'Заказы' }} />
        </Tab.Navigator>
    );
});

export default BottomTabNavigator;