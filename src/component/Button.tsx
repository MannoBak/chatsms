import React from 'react';
import { Pressable, StyleSheet, ViewStyle, StyleProp } from 'react-native';
import { useTheme } from '../theme/ThemeContext';
import { radius, space, size as sizes } from '../theme/tokens';
import { Txt } from './Txt';

type Variant = 'primary' | 'secondary' | 'ghost' | 'danger' | 'warning';

type Props = {
    title: string;
    onPress: () => void;
    variant?: Variant;
    size?: 'sm' | 'md';
    disabled?: boolean;
    accessibilityLabel?: string;
    style?: StyleProp<ViewStyle>;
};

export function Button({ title, onPress, variant = 'primary', size = 'md', disabled, accessibilityLabel, style }: Props) {
    const { colors } = useTheme();



    const palette = {
        primary: {
            bg: colors.laterite,
            border: colors.onLaterite,
            text: colors.onLaterite,
        },
        secondary: {
            bg: colors.surface,
            border: colors.onSurface,
            text: colors.ink,
        },
        ghost: {
            bg: 'transparent',
            border: 'transparent',
            text: colors.ink,
        },
        danger: {
            bg: colors.danger,
            border: 'transparent',
            text: colors.onDanger,
        },
        warning: {
            bg: colors.warning,
            border: colors.onWarning,
            text: colors.onWarning,
        },
        accent: {
            bg: colors.accent,
            border: colors.onAccent,
            text: colors.onAccent,
        },
    }[variant];

    const bg = disabled ? colors.surfaceSunken : palette.bg;

    const textColor = disabled ? colors.inkMuted : palette.text;
    const h = size === 'sm' ? 36 : sizes.tapTarget;





    return (
        <Pressable
            onPress={onPress}
            disabled={disabled}
            accessibilityLabel={accessibilityLabel}
            accessibilityRole="button"
            accessibilityState={{ disabled }}



            style={(pressed) => [
                styles.button,
                {
                    backgroundColor: pressed ? colors.surfaceSunken : bg,
                    height: h,
                    borderColor: palette.border,
                    borderWidth: variant === 'secondary' ? 1 : 0,
                },
                style,
            ]}
        >
            <Txt variant="label" style={{ color: textColor }}>
                {title}
            </Txt>
        </Pressable>
    );
}

const styles = StyleSheet.create({
    button: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        gap: space[2],
        borderWidth: 1,
        borderRadius: radius.pill,
    },
});

