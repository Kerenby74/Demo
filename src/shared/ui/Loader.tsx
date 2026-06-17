import React, { useEffect, useRef } from 'react';
import { View, Text, ActivityIndicator, StyleSheet, Animated, Easing } from 'react-native';
import { colors, typography, spacing, commonStyles } from '../styles';

interface LoaderProps {
    message?: string;
    size?: number;
}

export const Loader: React.FC<LoaderProps> = ({ message = 'Загрузка...', size = 60 }) => {
    const spinValue = useRef(new Animated.Value(0)).current;

    useEffect(() => {
        Animated.loop(
            Animated.timing(spinValue, {
                toValue: 1,
                duration: 1500,
                easing: Easing.linear,
                useNativeDriver: true,
            })
        ).start();
        // Очистка не обязательна для loop, но для порядка можно вернуть stop
    }, [spinValue]);

    const spin = spinValue.interpolate({
        inputRange: [0, 1],
        outputRange: ['0deg', '360deg'],
    });

    return (
        <View style={[commonStyles.center, styles.container]}>
            <Animated.View style={{ transform: [{ rotate: spin }] }}>
                <ActivityIndicator
                    size={size}
                    color={colors.primary.accent}
                />
            </Animated.View>
            {message && <Text style={styles.text}>{message}</Text>}
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: colors.secondary.background,
        padding: spacing.xl,
    },
    text: {
        ...typography.text2Medium,
        color: colors.text.notActive,
        marginTop: spacing.md,
    },
});