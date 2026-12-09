import React from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { useTheme } from '../theme/ThemeContext';
import { radius, space, size as sizes } from '../theme/tokens';
import { Reach } from '../types';
import { Icon } from './Icon';
import { Txt } from './Txt';

const REACH = {
  bluetooth: { icon: 'nearby' as const, label: 'Bluetooth', short: 'BT' },
  lan: { icon: 'lan' as const, label: 'Réseau local', short: 'Local' },
  offline: {
    icon: 'offline' as const,
    label: 'Hors de portée',
    short: 'Absent',
  },
};

export function TransportBadge({
  reach,
  compact,
  label,
}: {
  reach: Reach;
  compact?: boolean;
  label?: string;
}) {
  const { colors } = useTheme();
  const tone = {
    bluetooth: { bg: colors.bluetoothSoft, fg: colors.bluetooth },
    lan: { bg: colors.lanSoft, fg: colors.lan },
    offline: { bg: colors.surfaceSunken, fg: colors.inkMuted },
  }[reach];
  const d = REACH[reach];
  return (
    <View
      style={[
        styles.badge,
        {
          backgroundColor: tone.bg,
          height: compact ? 20 : 24,
          paddingHorizontal: compact ? 6 : space[2],
        },
      ]}
    >
      <Icon name={d.icon} size={14} color={tone.fg} strokeWidth={2} />
      <Txt variant="caption" style={{ color: tone.fg }}>
        {label ?? (compact ? d.short : d.label)}
      </Txt>
    </View>
  );
}

export function initials(name: string) {
  const p = name.trim().split(/\s+/);
  return (
    (p[0]?.[0] ?? '?') + (p.length > 1 ? p[p.length - 1][0] : '')
  ).toUpperCase();
}

export function Avatar({
  name,
  reach,
  size = sizes.avatar,
}: {
  name: string;
  reach?: Reach;
  size?: number;
}) {
  const { colors } = useTheme();
  const dot =
    reach === 'bluetooth'
      ? colors.bluetooth
      : reach === 'lan'
      ? colors.lan
      : null;
  return (
    <View
      accessibilityElementsHidden
      importantForAccessibility="no-hide-descendants"
      style={[
        styles.avatar,
        { width: size, height: size, backgroundColor: colors.lateriteSoft },
      ]}
    >
      <Txt
        variant="label"
        style={{
          color: colors.lateriteInk,
          fontSize: Math.round(size * 0.36),
          lineHeight: Math.round(size * 0.44),
        }}
      >
        {initials(name)}
      </Txt>
      {dot ? (
        <View
          style={[
            styles.dot,
            { backgroundColor: dot, borderColor: colors.surface },
          ]}
        />
      ) : null}
    </View>
  );
}

export function Signal({ level, color }: { level: number; color: string }) {
  const { colors } = useTheme();
  return (
    <View style={styles.signal} accessibilityLabel={`Signal ${level} sur 3`}>
      {[1, 2, 3].map(i => (
        <View
          key={i}
          style={{
            width: 3,
            height: 4 + i * 3,
            borderRadius: 1,
            backgroundColor: i <= level ? color : colors.line,
          }}
        />
      ))}
    </View>
  );
}

type PeerItemProps = {
  name: string;
  reach: Reach;
  signal?: number;
  subtitle?: string;
  time?: string;
  unread?: number;
  selected?: boolean;
  onPress?: () => void;
};

/** Ligne de la liste des contacts ou des conversations (72 px minimum). */
export function PeerItem({
  name,
  reach,
  signal = 2,
  subtitle,
  time,
  unread,
  selected,
  onPress,
}: PeerItemProps) {
  const { colors } = useTheme();
  const signalColor = reach === 'bluetooth' ? colors.bluetooth : colors.lan;
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={`${name}, ${REACH[reach].label}${
        unread ? `, ${unread} non lus` : ''
      }`}
      onPress={onPress}
      style={({ pressed }) => [
        styles.peer,
        {
          borderBottomColor: colors.line,
          backgroundColor:
            selected || pressed ? colors.lateriteSoft : colors.surface,
        },
      ]}
    >
      <Avatar name={name} reach={reach} />
      <View style={styles.peerBody}>
        <Txt variant="headline" numberOfLines={1}>
          {name}
        </Txt>
        <Txt variant="bodySm" tone="muted" numberOfLines={1}>
          {subtitle ?? (reach === 'offline' ? 'Hors de portée' : 'À portée')}
        </Txt>
      </View>
      <View style={styles.peerAside}>
        {time ? (
          <Txt variant="caption" tone="muted">
            {time}
          </Txt>
        ) : null}
        <View style={styles.row6}>
          {reach !== 'offline' ? (
            <Signal level={signal} color={signalColor} />
          ) : null}
          <TransportBadge reach={reach} compact />
        </View>
        {unread ? (
          <View style={[styles.unread, { backgroundColor: colors.laterite }]}>
            <Txt
              variant="caption"
              style={{ color: colors.onLaterite, fontWeight: '700' }}
            >
              {unread}
            </Txt>
          </View>
        ) : null}
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  badge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: space[1],
    borderRadius: radius.pill,
    alignSelf: 'flex-start',
  },
  avatar: {
    borderRadius: radius.pill,
    alignItems: 'center',
    justifyContent: 'center',
  },
  dot: {
    position: 'absolute',
    right: -1,
    bottom: -1,
    width: 12,
    height: 12,
    borderRadius: 6,
    borderWidth: 2,
  },
  signal: { flexDirection: 'row', alignItems: 'flex-end', gap: 2, height: 14 },
  peer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: space[3],
    minHeight: 72,
    paddingVertical: space[3],
    paddingHorizontal: space[4],
    borderBottomWidth: StyleSheet.hairlineWidth,
  },
  peerBody: { flex: 1, minWidth: 0, gap: 2 },
  peerAside: { alignItems: 'flex-end', gap: space[1] },
  row6: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  unread: {
    minWidth: 20,
    height: 20,
    paddingHorizontal: 6,
    borderRadius: radius.pill,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
