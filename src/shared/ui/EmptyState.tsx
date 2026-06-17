import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { colors, typography, spacing, commonStyles } from '../styles';

interface EmptyStateProps {
    message: string;
}

export const EmptyState: React.FC<EmptyStateProps> = ({ message }) => (
    <View style={[commonStyles.center, styles.container]}>
        <Text style={styles.text}>{message}</Text>
    </View>
);

const styles = StyleSheet.create({
    container: {
        padding: spacing.xl,
        backgroundColor: colors.secondary.background,
    },
    text: {
        ...typography.text1Regular,
        color: colors.text.notActive,
        textAlign: 'center',
    },
});