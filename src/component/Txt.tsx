import React from 'react';
import { Text, TextProps, TextStyle } from 'react-native';
import { useTheme } from '../theme/ThemeContext';
import { type as typeScale } from '../theme/tokens';


export type TextVariant = keyof typeof typeScale;


export type TexTone = 'ink' | 'muted' | 'accent' | 'danger' | 'warning' | 'onLaterie' | 'bluetooth'
    | 'lan';

type Props = TextProps & { variant?: TextVariant, tone?: TexTone, center?: boolean };




export function Txt({ variant = 'body', tone = 'ink', center, style: styleProp, ...props }: Props) {
    const { colors } = useTheme();

    const color = {
        ink: colors.ink,
        muted: colors.inkMuted,
        accent: colors.laterite,
        danger: colors.danger,
        warning: colors.warning,
        onLaterie: colors.onLaterite,
        bluetooth: colors.bluetooth,
        lan: colors.lan
    }[tone];

    const style: TextStyle = {
        ...(typeScale[variant] as TextStyle),
        color,
        ...(center ? { textAlign: 'center' as const } : null),
    };



    return (
        <Text
            {...props}
            style={[style, styleProp]}
        />
    );
}



