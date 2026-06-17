import React from 'react';
import { View, Text, Switch, StyleSheet } from 'react-native';
import { observer } from 'mobx-react-lite';
import { useNavigation } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';
import { useOptions } from '../hooks/useOptions';
import { CartStackParamList } from '../../../../navigation/BottomTabNavigator';
import { PrimaryButton } from '../../../../shared/ui/PrimaryButton';
import { colors, typography, spacing, commonStyles } from '../../../../shared/styles';

const OptionsScreen = observer(() => {
    const { availableOptions, selectedOptionIds, toggleOption } = useOptions();
    const navigation = useNavigation<StackNavigationProp<CartStackParamList>>();

    const handleToggle = (id: string) => toggleOption(id);

    return (
        <View style={[commonStyles.pageContainer, styles.container]}>
            <Text style={styles.subtitle}>Выберите дополнительные услуги</Text>

            <View style={styles.optionsList}>
                {availableOptions.map((option) => (
                    <View key={option.id} style={styles.optionRow}>
                        <View style={styles.optionTextContainer}>
                            <Text style={styles.optionTitle}>{option.title}</Text>
                            {option.description && (
                                <Text style={styles.optionDescription}>{option.description}</Text>
                            )}
                        </View>
                        <Switch
                            value={selectedOptionIds.includes(option.id)}
                            onValueChange={() => handleToggle(option.id)}
                            trackColor={{ false: colors.secondary.switchBackground, true: colors.primary.accent }}
                            thumbColor={selectedOptionIds.includes(option.id) ? colors.container.white : colors.text.notActive}
                            ios_backgroundColor={colors.secondary.switchBackground}
                            style={styles.switch}
                        />
                    </View>
                ))}
            </View>

            <View style={commonStyles.footer}>
                <PrimaryButton
                    title="Перейти к оформлению"
                    onPress={() => navigation.navigate('Checkout')}
                />
            </View>
        </View>
    );
});

const styles = StyleSheet.create({
    container: {
        flex: 1,
        paddingHorizontal: spacing.lg,
        paddingTop: spacing.lg,
    },
    title: {
        ...typography.h2Medium,
        color: colors.text.basic,
        marginBottom: spacing.xs,
    },
    subtitle: {
        ...typography.text2Regular,
        color: colors.text.notActive,
        marginBottom: spacing.xl,
    },
    optionsList: {
        flex: 1,
        marginTop: spacing.sm,
    },
    optionRow: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingVertical: spacing.md,
        borderBottomWidth: 1,
        borderBottomColor: colors.secondary.borderColor,
    },
    optionTextContainer: {
        flex: 1,
        marginRight: spacing.md,
    },
    optionTitle: {
        ...typography.text1Medium,
        color: colors.text.basic,
    },
    optionDescription: {
        ...typography.text3Regular,
        color: colors.text.notActive,
        marginTop: 2,
    },
    switch: {
        transform: [{ scaleX: 0.9 }, { scaleY: 0.9 }],
    },
});

export default OptionsScreen;