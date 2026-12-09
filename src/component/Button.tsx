import React from 'react';
import { Pressable, StyleSheet, ViewStyle, StyleProp } from 'react-native';
import { useTheme } from '../theme/ThemeContext';
import { radius, space, size as sizes } from '../theme/tokens';
import { Icon, IconName } from './Icon';
import { Txt } from './Txt';

type Variant = 'primary' | 'secondary' | 'ghost' | 'danger';

type Props = {
  title?: string;
  onPress?: () => void;
  variant?: Variant;
  size?: 'md' | 'sm';
  icon?: IconName;
  disabled?: boolean;
  accessibilityLabel?: string;
  style?: StyleProp<ViewStyle>;
};

/** Bouton pilule, 48 px de haut (36 px en petit). Un seul « primary » par écran. */
export function Button({
  title,
  onPress,
  variant = 'primary',
  size = 'md',
  icon,
  disabled,
  accessibilityLabel,
  style,
}: Props) {
  const { colors } = useTheme();
  const palette = {
    primary: {
      bg: colors.laterite,
      fg: colors.onLaterite,
      border: 'transparent',
    },
    secondary: {
      bg: colors.surfaceRaised,
      fg: colors.ink,
      border: colors.lineStrong,
    },
    ghost: { bg: 'transparent', fg: colors.lateriteInk, border: 'transparent' },
    danger: { bg: colors.danger, fg: colors.onDanger, border: 'transparent' },
  }[variant];
  const bg = disabled ? colors.surfaceSunken : palette.bg;
  const fg = disabled ? colors.inkMuted : palette.fg;
  const iconOnly = !title;
  const h = size === 'sm' ? 36 : sizes.tapTarget;
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel ?? title}
      accessibilityState={{ disabled }}
      disabled={disabled}
      onPress={onPress}
      hitSlop={size === 'sm' ? 6 : 0}
      style={({ pressed }) => [
        styles.base,
        {
          minHeight: h,
          backgroundColor: bg,
          borderColor: disabled ? colors.line : palette.border,
          paddingHorizontal: iconOnly ? 0 : size === 'sm' ? space[4] : space[5],
          width: iconOnly ? h : undefined,
          opacity: pressed ? 0.8 : 1,
        },
        style,
      ]}
    >
      {icon ? (
        <Icon name={icon} size={size === 'sm' ? 16 : 20} color={fg} />
      ) : null}
      {title ? (
        <Txt variant="label" style={{ color: fg }}>
          {title}
        </Txt>
      ) : null}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  base: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: space[2],
    borderRadius: radius.pill,
    borderWidth: 1,
  },
});
