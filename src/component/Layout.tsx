import React from 'react';
import {
  Pressable,
  ScrollView,
  StyleSheet,
  Switch,
  View,
  ViewStyle,
  StyleProp,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { useTheme } from '../theme/ThemeContext';
import { radius, space } from '../theme/tokens';
import { Icon } from './Icon';
import { Txt } from './Txt';
import { shadow } from './Chat';

export function Screen({
  children,
  scroll,
  edges = ['top'],
}: {
  children: React.ReactNode;
  scroll?: boolean;
  edges?: ('top' | 'bottom')[];
}) {
  const { colors } = useTheme();
  return (
    <SafeAreaView
      edges={edges}
      style={[styles.flex, { backgroundColor: colors.surface }]}
    >
      {scroll ? (
        <ScrollView
          contentContainerStyle={styles.scroll}
          keyboardShouldPersistTaps="handled"
        >
          {children}
        </ScrollView>
      ) : (
        children
      )}
    </SafeAreaView>
  );
}

/** En-tête d'écran : grand titre (onglets) ou retour + titre (écrans empilés). */
export function Header({
  title,
  subtitle,
  back,
  right,
  large,
}: {
  title: string;
  subtitle?: string;
  back?: boolean;
  right?: React.ReactNode;
  large?: boolean;
}) {
  const { colors } = useTheme();
  const navigation = useNavigation();
  return (
    <View style={[styles.header, large ? styles.headerLarge : null]}>
      {back ? (
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Retour"
          onPress={() => navigation.goBack()}
          style={styles.back}
          hitSlop={4}
        >
          <Icon name="back" size={24} color={colors.ink} />
        </Pressable>
      ) : null}
      <View style={styles.flex}>
        {subtitle ? (
          <Txt variant="bodySm" tone="muted">
            {subtitle}
          </Txt>
        ) : null}
        <Txt
          variant={large ? 'screenTitle' : 'title'}
          accessibilityRole="header"
        >
          {title}
        </Txt>
      </View>
      {right}
    </View>
  );
}

export function SectionTitle({
  children,
  style,
}: {
  children: string;
  style?: StyleProp<ViewStyle>;
}) {
  return (
    <View style={[styles.section, style]}>
      <Txt variant="overline" tone="muted">
        {children}
      </Txt>
    </View>
  );
}

export function Card({
  children,
  style,
  tone = 'raised',
}: {
  children: React.ReactNode;
  style?: StyleProp<ViewStyle>;
  tone?: 'raised' | 'sunken' | 'lan' | 'accent';
}) {
  const { colors } = useTheme();
  const bg = {
    raised: colors.surfaceRaised,
    sunken: colors.surfaceSunken,
    lan: colors.lanSoft,
    accent: colors.lateriteSoft,
  }[tone];
  return (
    <View
      style={[
        styles.card,
        { backgroundColor: bg },
        tone === 'raised' && shadow(colors.shadow),
        style,
      ]}
    >
      {children}
    </View>
  );
}

/** Ligne avec titre, description et interrupteur. Toute la ligne est cliquable. */
export function SwitchRow({
  title,
  description,
  value,
  onValueChange,
  divider = true,
  leading,
}: {
  title: string;
  description?: string;
  value: boolean;
  onValueChange: (v: boolean) => void;
  divider?: boolean;
  leading?: React.ReactNode;
}) {
  const { colors } = useTheme();
  return (
    <Pressable
      accessibilityRole="switch"
      accessibilityState={{ checked: value }}
      accessibilityLabel={title}
      accessibilityHint={description}
      onPress={() => onValueChange(!value)}
      style={[
        styles.row,
        divider && {
          borderBottomWidth: StyleSheet.hairlineWidth,
          borderBottomColor: colors.line,
        },
      ]}
    >
      {leading}
      <View style={styles.flex}>
        <Txt variant="bodyBold">{title}</Txt>
        {description ? (
          <Txt variant="bodySm" tone="muted">
            {description}
          </Txt>
        ) : null}
      </View>
      <Switch
        value={value}
        onValueChange={onValueChange}
        trackColor={{ false: colors.surfaceSunken, true: colors.laterite }}
        thumbColor={value ? colors.onLaterite : colors.inkMuted}
        ios_backgroundColor={colors.surfaceSunken}
        importantForAccessibility="no"
      />
    </Pressable>
  );
}

export function RadioRow({
  label,
  hint,
  selected,
  onPress,
  divider = true,
}: {
  label: string;
  hint?: string;
  selected: boolean;
  onPress: () => void;
  divider?: boolean;
}) {
  const { colors } = useTheme();
  return (
    <Pressable
      accessibilityRole="radio"
      accessibilityState={{ checked: selected }}
      accessibilityLabel={label}
      accessibilityHint={hint}
      onPress={onPress}
      style={[
        styles.row,
        { minHeight: 52 },
        divider && {
          borderBottomWidth: StyleSheet.hairlineWidth,
          borderBottomColor: colors.line,
        },
      ]}
    >
      <View
        style={[
          styles.radio,
          { borderColor: selected ? colors.laterite : colors.lineStrong },
        ]}
      >
        {selected ? (
          <View
            style={[styles.radioDot, { backgroundColor: colors.laterite }]}
          />
        ) : null}
      </View>
      <Txt variant={selected ? 'bodyBold' : 'body'} style={styles.flex}>
        {label}
      </Txt>
      {hint ? (
        <Txt variant="caption" tone="muted">
          {hint}
        </Txt>
      ) : null}
    </Pressable>
  );
}

/** Choix segmenté (2 à 4 options). */
export function Segmented<T extends string>({
  options,
  value,
  onChange,
}: {
  options: { value: T; label: string }[];
  value: T;
  onChange: (v: T) => void;
}) {
  const { colors } = useTheme();
  return (
    <View
      accessibilityRole="tablist"
      style={[styles.segmented, { backgroundColor: colors.surfaceSunken }]}
    >
      {options.map(o => {
        const on = o.value === value;
        return (
          <Pressable
            key={o.value}
            accessibilityRole="tab"
            accessibilityState={{ selected: on }}
            onPress={() => onChange(o.value)}
            style={[
              styles.segment,
              on && {
                backgroundColor: colors.surfaceRaised,
                ...shadow(colors.shadow),
              },
            ]}
          >
            <Txt variant="label" tone={on ? 'ink' : 'muted'}>
              {o.label}
            </Txt>
          </Pressable>
        );
      })}
    </View>
  );
}

export function NavRow({
  icon,
  title,
  description,
  onPress,
  divider = true,
}: {
  icon: React.ComponentProps<typeof Icon>['name'];
  title: string;
  description?: string;
  onPress: () => void;
  divider?: boolean;
}) {
  const { colors } = useTheme();
  return (
    <Pressable
      accessibilityRole="button"
      onPress={onPress}
      style={({ pressed }) => [
        styles.row,
        divider && {
          borderBottomWidth: StyleSheet.hairlineWidth,
          borderBottomColor: colors.line,
        },
        pressed && { opacity: 0.7 },
      ]}
    >
      <Icon name={icon} size={22} color={colors.inkMuted} />
      <View style={styles.flex}>
        <Txt variant="bodyBold">{title}</Txt>
        {description ? (
          <Txt variant="bodySm" tone="muted">
            {description}
          </Txt>
        ) : null}
      </View>
      <Icon name="chevron" size={18} color={colors.inkMuted} />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1, minWidth: 0 },
  scroll: { paddingBottom: space[6] },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: space[2],
    paddingTop: space[3],
    paddingBottom: space[2],
    paddingHorizontal: space[3],
  },
  headerLarge: { paddingTop: space[5], paddingHorizontal: space[4] },
  back: {
    width: 44,
    height: 44,
    alignItems: 'center',
    justifyContent: 'center',
    marginLeft: -space[2],
  },
  section: {
    paddingTop: space[5],
    paddingBottom: space[2],
    paddingHorizontal: space[4],
  },
  card: { borderRadius: radius.md, padding: space[4] },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: space[3],
    minHeight: 60,
    paddingVertical: space[2],
  },
  radio: {
    width: 22,
    height: 22,
    borderRadius: 11,
    borderWidth: 2,
    alignItems: 'center',
    justifyContent: 'center',
  },
  radioDot: { width: 10, height: 10, borderRadius: 5 },
  segmented: {
    flexDirection: 'row',
    padding: space[1],
    borderRadius: radius.pill,
  },
  segment: {
    flex: 1,
    minHeight: 40,
    borderRadius: radius.pill,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
