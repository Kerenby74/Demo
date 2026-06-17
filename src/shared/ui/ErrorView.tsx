import React from 'react';
import { View, Text, Button, StyleSheet } from 'react-native';
import { colors, typography, spacing, commonStyles } from '../styles';

interface ErrorViewProps {
    message: string;
    onRetry: () => void;
    retryTitle?: string;
}

export const ErrorView: React.FC<ErrorViewProps> = ({message, onRetry, retryTitle = 'Повторить'}) => (
    <View style={[commonStyles.center, styles.container]}>
        <Text style={styles.errorText}>{message}</Text>
        <Button title={retryTitle} onPress={onRetry} color={colors.primary.accent} />
    </View>
);

const styles = StyleSheet.create({
    container: {
        padding: spacing.xl,
        backgroundColor: colors.secondary.background,
    },
    errorText: {
        ...typography.text1Medium,
        color: colors.text.red,
        textAlign: 'center',
        marginBottom: spacing.lg,
    },
});