import { StyleSheet } from 'react-native';

export const fontFamily = {
    regular: 'Inter-Regular',
    medium: 'Inter-Medium',
    semibold: 'Inter-SemiBold',
    bold: 'Inter-Bold',
};

export const typography = StyleSheet.create({
    h1Bold: {
        fontFamily: fontFamily.bold,
        fontWeight: '700',
        fontSize: 22,
        lineHeight: 28,
    },
    h1Semibold: {
        fontFamily: fontFamily.semibold,
        fontWeight: '600',
        fontSize: 22,
        lineHeight: 28,
    },
    h1Medium: {
        fontFamily: fontFamily.medium,
        fontWeight: '500',
        fontSize: 22,
        lineHeight: 28,
    },
    h2Medium: {
        fontFamily: fontFamily.medium,
        fontWeight: '500',
        fontSize: 18,
        lineHeight: 24,
    },
    h3Bold: {
        fontFamily: fontFamily.bold,
        fontWeight: '700',
        fontSize: 16,
        lineHeight: 24,
    },
    h3Semibold: {
        fontFamily: fontFamily.semibold,
        fontWeight: '600',
        fontSize: 16,
        lineHeight: 24,
    },
    h3Medium: {
        fontFamily: fontFamily.medium,
        fontWeight: '500',
        fontSize: 16,
        lineHeight: 24,
    },
    h3Regular: {
        fontFamily: fontFamily.regular,
        fontWeight: '400',
        fontSize: 16,
        lineHeight: 24,
    },
    h4Bold: {
        fontFamily: fontFamily.bold,
        fontWeight: '700',
        fontSize: 14,
        lineHeight: 22,
    },
    h4Semibold: {
        fontFamily: fontFamily.semibold,
        fontWeight: '600',
        fontSize: 14,
        lineHeight: 22,
    },
    h4Medium: {
        fontFamily: fontFamily.medium,
        fontWeight: '500',
        fontSize: 14,
        lineHeight: 22,
    },
    h4Regular: {
        fontFamily: fontFamily.regular,
        fontWeight: '400',
        fontSize: 14,
        lineHeight: 22,
    },
    text1Semibold: {
        fontFamily: fontFamily.semibold,
        fontWeight: '600',
        fontSize: 16,
        lineHeight: 24,
    },
    text1Medium: {
        fontFamily: fontFamily.medium,
        fontWeight: '500',
        fontSize: 16,
        lineHeight: 24,
    },
    text1Regular: {
        fontFamily: fontFamily.regular,
        fontWeight: '400',
        fontSize: 16,
        lineHeight: 24,
    },
    text2Semibold: {
        fontFamily: fontFamily.semibold,
        fontWeight: '600',
        fontSize: 14,
        lineHeight: 22,
    },
    text2Medium: {
        fontFamily: fontFamily.medium,
        fontWeight: '500',
        fontSize: 14,
        lineHeight: 22,
    },
    text2Regular: {
        fontFamily: fontFamily.regular,
        fontWeight: '400',
        fontSize: 14,
        lineHeight: 22,
    },
    text3Semibold: {
        fontFamily: fontFamily.semibold,
        fontWeight: '600',
        fontSize: 12,
        lineHeight: 20,
    },
    text3Medium: {
        fontFamily: fontFamily.medium,
        fontWeight: '500',
        fontSize: 12,
        lineHeight: 20,
    },
    text3Bold: {
        fontFamily: fontFamily.bold,
        fontWeight: '700',
        fontSize: 12,
        lineHeight: 20,
    },
    text3Regular: {
        fontFamily: fontFamily.regular,
        fontWeight: '400',
        fontSize: 12,
        lineHeight: 20,
    },
    textCaptionRegular: {
        fontFamily: fontFamily.regular,
        fontWeight: '400',
        fontSize: 11,
        lineHeight: 14,
    },
});