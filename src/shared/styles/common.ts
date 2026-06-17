import { StyleSheet } from 'react-native';
import { colors } from './colors';
import { spacing } from './spacing';

export const commonStyles = StyleSheet.create({
    safeArea: {
        flex: 1,
        backgroundColor: colors.secondary.background,
    },
    pageContainer: {
        flex: 1,
        backgroundColor: colors.secondary.background,
        paddingHorizontal: spacing.lg,
        paddingBottom: 10,
    },
    stackPageContainer: {
        backgroundColor: colors.container.white,
        flex: 1,
    },
    center: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
    row: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    formInput: {
        backgroundColor: colors.container.white,
        minHeight: 48,
        borderRadius: 20,
        paddingVertical: spacing.md,
        paddingLeft: spacing.md,
        paddingRight: spacing.lg,
        elevation: 1,
        shadowColor: colors.text.black,
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.07,
        shadowRadius: 6,
    },
    shadowContainer: {
        opacity: 1,
        shadowColor: colors.text.black,
        shadowOffset: { width: 0, height: 3 },
        shadowOpacity: 0.12,
        shadowRadius: 2,
        elevation: 3,
        borderWidth: 1,
        borderColor: colors.container.inputBorder,
    },
    footer: {
        marginTop: spacing.lg,
        paddingTop: spacing.lg,
        borderTopWidth: 1,
        borderColor: colors.secondary.borderColor,
    },
});