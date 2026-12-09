import React, { useState } from 'react';
import { Pressable, StyleSheet, TextInput, View } from 'react-native';
import { useTheme } from '../theme/ThemeContext';
import { radius, space, type as typeScale } from '../theme/tokens';
import { MessageStatus, Transfer, Transport } from '../types';
import { formatMb, formatTime } from '../utils/format';
import { Button } from './Button';
import { Icon, IconName } from './Icon';
import { TransportBadge } from './Peer';
import { Txt } from './Txt';

const STATUS: Record<MessageStatus, { icon: IconName; label: string }> = {
  queued: { icon: 'clock', label: 'En attente' },
  sent: { icon: 'check', label: 'Envoyé' },
  delivered: { icon: 'checks', label: 'Reçu' },
  read: { icon: 'checks', label: 'Lu' },
  failed: { icon: 'alert', label: 'Échec' },
};

type MetaProps = {
  time: number;
  transport?: Transport;
  status?: MessageStatus;
  out: boolean;
  onRetry?: () => void;
  relayed?: boolean;
};

function Meta({ time, transport, status, out, onRetry, relayed }: MetaProps) {
  const { colors } = useTheme();
  const st = status ? STATUS[status] : null;
  const stColor =
    status === 'queued'
      ? colors.warning
      : status === 'failed'
      ? colors.danger
      : status === 'read'
      ? colors.lateriteInk
      : colors.inkMuted;
  return (
    <View style={[styles.meta, out && styles.metaOut]}>
      <Txt variant="caption" tone="muted">
        {formatTime(time)}
      </Txt>
      {transport ? (
        <Icon
          name={transport === 'bluetooth' ? 'nearby' : 'lan'}
          size={14}
          color={colors.inkMuted}
          accessibilityLabel={
            transport === 'bluetooth' ? 'Bluetooth' : 'Réseau local'
          }
        />
      ) : null}
      {relayed ? (
        <Icon
          name="route"
          size={14}
          color={colors.inkMuted}
          accessibilityLabel="Relayé"
        />
      ) : null}
      {out && st ? (
        <View style={styles.status}>
          <Icon
            name={st.icon}
            size={16}
            color={stColor}
            strokeWidth={status === 'read' ? 2.5 : 1.75}
          />
          <Txt
            variant="caption"
            style={{
              color: stColor,
              fontWeight: status === 'failed' ? '700' : '400',
            }}
          >
            {st.label}
          </Txt>
        </View>
      ) : null}
      {out && status === 'failed' && onRetry ? (
        <Pressable accessibilityRole="button" onPress={onRetry} hitSlop={10}>
          <Txt
            variant="caption"
            style={{
              color: colors.danger,
              fontWeight: '700',
              textDecorationLine: 'underline',
            }}
          >
            Réessayer
          </Txt>
        </Pressable>
      ) : null}
    </View>
  );
}

type BubbleProps = {
  out: boolean;
  text: string;
  time: number;
  status?: MessageStatus;
  transport?: Transport;
  author?: string;
  relayed?: boolean;
  onRetry?: () => void;
  onLongPress?: () => void;
};

/** Bulle de message : envoyée en latérite, reçue en blanc ; en attente ou en échec, fond clair. */
export function MessageBubble({
  out,
  text,
  time,
  status,
  transport,
  author,
  relayed,
  onRetry,
  onLongPress,
}: BubbleProps) {
  const { colors } = useTheme();
  const pending = out && (status === 'queued' || status === 'failed');
  const bg = out
    ? pending
      ? colors.lateriteSoft
      : colors.laterite
    : colors.surfaceRaised;
  const fg = out && !pending ? colors.onLaterite : colors.ink;
  return (
    <View style={[styles.msg, out ? styles.msgOut : styles.msgIn]}>
      {author && !out ? (
        <Txt variant="caption" tone="accent" style={styles.author}>
          {author}
        </Txt>
      ) : null}
      <Pressable
        onLongPress={onLongPress}
        style={[
          styles.bubble,
          { backgroundColor: bg },
          out
            ? { borderBottomRightRadius: radius.sm }
            : { borderBottomLeftRadius: radius.sm, ...shadow(colors.shadow) },
          status === 'failed' && { borderWidth: 1, borderColor: colors.danger },
        ]}
      >
        <Txt variant="body" style={{ color: fg }}>
          {text}
        </Txt>
      </Pressable>
      <Meta
        time={time}
        transport={transport}
        status={out ? status : undefined}
        out={out}
        onRetry={onRetry}
        relayed={relayed}
      />
    </View>
  );
}

type VoiceProps = {
  out: boolean;
  durationS: number;
  bars: number[];
  time: number;
  status?: MessageStatus;
  transport?: Transport;
};

/** Message vocal : bouton lecture, forme d'onde, durée. */
export function VoiceBubble({
  out,
  durationS,
  bars,
  time,
  status,
  transport,
}: VoiceProps) {
  const { colors } = useTheme();
  const [played, setPlayed] = useState(0);
  const bg = out ? colors.laterite : colors.surfaceRaised;
  const fg = out ? colors.onLaterite : colors.ink;
  const done = Math.round(played * bars.length);
  return (
    <View style={[styles.msg, out ? styles.msgOut : styles.msgIn]}>
      <View
        style={[
          styles.voice,
          { backgroundColor: bg },
          out
            ? { borderBottomRightRadius: radius.sm }
            : { borderBottomLeftRadius: radius.sm, ...shadow(colors.shadow) },
        ]}
      >
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Écouter le message vocal"
          onPress={() => setPlayed(p => (p >= 1 ? 0 : Math.min(1, p + 0.35)))}
          style={[
            styles.play,
            { backgroundColor: out ? colors.onLaterite : colors.laterite },
          ]}
        >
          <Icon
            name="play"
            size={16}
            color={out ? colors.laterite : colors.onLaterite}
          />
        </Pressable>
        <View
          style={styles.wave}
          accessibilityElementsHidden
          importantForAccessibility="no-hide-descendants"
        >
          {bars.map((h, i) => (
            <View
              key={i}
              style={{
                width: 3,
                height: h,
                borderRadius: 2,
                backgroundColor:
                  i < done
                    ? out
                      ? fg
                      : colors.laterite
                    : out
                    ? fg
                    : colors.lineStrong,
                opacity: out && i >= done ? 0.55 : 1,
              }}
            />
          ))}
        </View>
        <Txt
          variant="mono"
          style={{ color: out ? fg : colors.inkMuted, fontSize: 12 }}
        >{`0:${String(durationS).padStart(2, '0')}`}</Txt>
      </View>
      <Meta
        time={time}
        transport={transport}
        status={out ? status : undefined}
        out={out}
      />
    </View>
  );
}

type FileProps = {
  transfer: Transfer;
  from?: string;
  onAccept?: () => void;
  onDecline?: () => void;
  onPause?: () => void;
  onResume?: () => void;
  onOpen?: () => void;
};

/** Carte de document : proposé, en cours, en pause, terminé, en échec ou en attente du destinataire. */
export function FileTransferCard({
  transfer: t,
  from,
  onAccept,
  onDecline,
  onPause,
  onResume,
  onOpen,
}: FileProps) {
  const { colors } = useTheme();
  const out = t.direction === 'out';
  const pct = Math.round(t.progress * 100);
  const ext = (t.name.split('.').pop() ?? 'fic').slice(0, 4).toUpperCase();
  const showBar =
    t.state === 'transferring' || t.state === 'paused' || t.state === 'failed';
  const barColor = t.transport === 'bluetooth' ? colors.bluetooth : colors.lan;
  return (
    <View
      style={[
        styles.file,
        out
          ? { backgroundColor: colors.lateriteSoft, alignSelf: 'flex-end' }
          : {
              backgroundColor: colors.surfaceRaised,
              borderColor: colors.line,
              borderWidth: 1,
              ...shadow(colors.shadow),
            },
      ]}
    >
      <View style={styles.fileHead}>
        <View
          style={[
            styles.ext,
            {
              backgroundColor: out
                ? colors.surfaceRaised
                : colors.surfaceSunken,
            },
          ]}
        >
          <Txt variant="mono" style={{ fontSize: 11 }}>
            {ext}
          </Txt>
        </View>
        <View style={styles.flex}>
          <Txt variant="label" numberOfLines={1} style={{ fontSize: 15 }}>
            {t.name}
          </Txt>
          <Txt variant="mono" tone="muted">
            {showBar
              ? `${formatMb(t.sizeMb * t.progress)} sur ${formatMb(t.sizeMb)}`
              : formatMb(t.sizeMb)}
          </Txt>
        </View>
        <TransportBadge reach={t.transport} compact />
      </View>
      {showBar ? (
        <View
          accessibilityRole="progressbar"
          accessibilityValue={{ min: 0, max: 100, now: pct }}
          style={[
            styles.track,
            {
              backgroundColor: out
                ? colors.surfaceRaised
                : colors.surfaceSunken,
            },
          ]}
        >
          <View
            style={{
              width: `${pct}%`,
              height: '100%',
              borderRadius: radius.pill,
              backgroundColor: barColor,
              opacity: t.state === 'transferring' ? 1 : 0.45,
            }}
          />
        </View>
      ) : null}
      <View style={styles.fileFoot}>
        {t.state === 'offered' ? (
          <Txt variant="caption" tone="muted">
            Proposé par {from ?? 'un contact'}
          </Txt>
        ) : null}
        {t.state === 'transferring' ? (
          <Txt variant="caption" tone="muted">
            {out ? 'Envoi' : 'Réception'} · {pct} %
          </Txt>
        ) : null}
        {t.state === 'paused' ? (
          <Txt variant="caption" tone="muted">
            En pause · {pct} %
          </Txt>
        ) : null}
        {t.state === 'waiting' ? (
          <Txt variant="caption" tone="warning">
            En attente du destinataire
          </Txt>
        ) : null}
        {t.state === 'done' ? (
          <View style={styles.status}>
            <Icon name="check" size={16} color={colors.ink} />
            <Txt variant="caption">{out ? 'Envoyé' : 'Reçu'}</Txt>
          </View>
        ) : null}
        {t.state === 'failed' ? (
          <View style={styles.status}>
            <Icon name="alert" size={16} color={colors.danger} />
            <Txt variant="caption" tone="danger" style={{ fontWeight: '700' }}>
              Transfert interrompu
            </Txt>
          </View>
        ) : null}
        <View style={styles.actions}>
          {t.state === 'offered' ? (
            <>
              <Button
                size="sm"
                variant="secondary"
                title="Refuser"
                onPress={onDecline}
              />
              <Button
                size="sm"
                icon="download"
                title="Recevoir"
                onPress={onAccept}
              />
            </>
          ) : null}
          {t.state === 'transferring' && onPause ? (
            <Button
              size="sm"
              variant="ghost"
              icon="pause"
              title="Pause"
              onPress={onPause}
            />
          ) : null}
          {(t.state === 'paused' || t.state === 'failed') && onResume ? (
            <Button
              size="sm"
              variant="ghost"
              icon="retry"
              title={t.state === 'paused' ? 'Reprendre' : 'Réessayer'}
              onPress={onResume}
            />
          ) : null}
          {t.state === 'done' && !out && onOpen ? (
            <Button size="sm" variant="ghost" title="Ouvrir" onPress={onOpen} />
          ) : null}
        </View>
      </View>
    </View>
  );
}

type ComposerProps = {
  placeholder?: string;
  hint?: string;
  onSend: (text: string) => void;
  onAttach?: () => void;
  onVoice?: () => void;
};

/** Zone de saisie : pièce jointe, champ, envoi (ou micro quand le champ est vide). */
export function Composer({
  placeholder = 'Écrire un message',
  hint,
  onSend,
  onAttach,
  onVoice,
}: ComposerProps) {
  const { colors } = useTheme();
  const [value, setValue] = useState('');
  const empty = value.trim().length === 0;
  const send = () => {
    if (!empty) {
      onSend(value.trim());
      setValue('');
    }
  };
  return (
    <View style={{ backgroundColor: colors.surfaceRaised }}>
      {hint ? (
        <Txt variant="caption" tone="muted" style={styles.hint}>
          {hint}
        </Txt>
      ) : null}
      <View style={[styles.composer, { borderTopColor: colors.line }]}>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Partager un fichier"
          onPress={onAttach}
          style={styles.iconBtn}
        >
          <Icon name="attach" size={22} color={colors.inkMuted} />
        </Pressable>
        <View
          style={[
            styles.field,
            {
              backgroundColor: colors.surfaceSunken,
              borderColor: colors.lineStrong,
            },
          ]}
        >
          <TextInput
            value={value}
            onChangeText={setValue}
            placeholder={placeholder}
            placeholderTextColor={colors.inkMuted}
            accessibilityLabel="Message"
            multiline
            style={[typeScale.body, styles.input, { color: colors.ink }]}
          />
        </View>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel={
            empty ? 'Enregistrer un message vocal' : 'Envoyer'
          }
          onPress={empty ? onVoice : send}
          style={[styles.iconBtn, { backgroundColor: colors.laterite }]}
        >
          <Icon
            name={empty ? 'mic' : 'send'}
            size={20}
            color={colors.onLaterite}
          />
        </Pressable>
      </View>
    </View>
  );
}

type BannerState = 'scanning' | 'connected' | 'offline' | 'queued';

/** Bandeau de connectivité : qui peut recevoir mes messages maintenant ? */
export function ConnectionBanner({
  state,
  count = 0,
  network,
  action,
  onAction,
}: {
  state: BannerState;
  count?: number;
  network?: string;
  action?: string;
  onAction?: () => void;
}) {
  const { colors } = useTheme();
  const cfg = {
    scanning: {
      icon: 'scan' as const,
      iconColor: colors.bluetooth,
      bg: colors.surfaceRaised,
      border: 'transparent',
      strong: 'Recherche d’appareils à proximité…',
      rest: ' Bluetooth et réseau local.',
    },
    connected: {
      icon: 'lan' as const,
      iconColor: colors.lan,
      bg: colors.lanSoft,
      border: 'transparent',
      strong: `${count} appareil${count > 1 ? 's' : ''} à portée`,
      rest: network ? ` · ${network}` : '',
    },
    queued: {
      icon: 'clock' as const,
      iconColor: colors.warning,
      bg: colors.surfaceRaised,
      border: colors.warning,
      strong: `${count} message${count > 1 ? 's' : ''} en attente`,
      rest: ' — ils partiront dès que le destinataire sera à portée.',
    },
    offline: {
      icon: 'offline' as const,
      iconColor: colors.inkMuted,
      bg: colors.surfaceSunken,
      border: 'transparent',
      strong: 'Personne à proximité.',
      rest: ' Rapproche-toi ou rejoins le même Wi-Fi.',
    },
  }[state];
  return (
    <View
      accessibilityRole="summary"
      style={[
        styles.banner,
        {
          backgroundColor: cfg.bg,
          borderColor: cfg.border,
          borderWidth: state === 'queued' ? 1.5 : 0,
        },
      ]}
    >
      <Icon name={cfg.icon} size={20} color={cfg.iconColor} />
      <Txt variant="bodySm" style={styles.flex}>
        <Txt variant="label">{cfg.strong}</Txt>
        {cfg.rest}
      </Txt>
      {action ? (
        <Button size="sm" variant="ghost" title={action} onPress={onAction} />
      ) : null}
    </View>
  );
}

export function shadow(color: string) {
  return {
    shadowColor: color,
    shadowOpacity: 0.08,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 2 },
    elevation: 1,
  };
}

const styles = StyleSheet.create({
  flex: { flex: 1, minWidth: 0 },
  msg: { maxWidth: '78%', gap: space[1] },
  msgIn: { alignSelf: 'flex-start', alignItems: 'flex-start' },
  msgOut: { alignSelf: 'flex-end', alignItems: 'flex-end' },
  author: { fontWeight: '700', paddingHorizontal: space[1] },
  bubble: {
    paddingVertical: space[2],
    paddingHorizontal: space[3],
    borderRadius: radius.lg,
  },
  meta: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: space[1],
    paddingHorizontal: space[1],
    flexWrap: 'wrap',
  },
  metaOut: { justifyContent: 'flex-end' },
  status: { flexDirection: 'row', alignItems: 'center', gap: 2 },
  voice: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    paddingVertical: space[2],
    paddingLeft: space[2],
    paddingRight: 14,
    borderRadius: radius.lg,
  },
  play: {
    width: 40,
    height: 40,
    borderRadius: radius.pill,
    alignItems: 'center',
    justifyContent: 'center',
  },
  wave: { flexDirection: 'row', alignItems: 'center', gap: 2, height: 28 },
  file: {
    width: 300,
    maxWidth: '100%',
    gap: space[3],
    padding: space[3],
    borderRadius: radius.md,
  },
  fileHead: { flexDirection: 'row', alignItems: 'center', gap: space[3] },
  ext: {
    width: 40,
    height: 44,
    borderRadius: radius.sm,
    alignItems: 'center',
    justifyContent: 'center',
  },
  track: { height: 6, borderRadius: radius.pill, overflow: 'hidden' },
  fileFoot: {
    flexDirection: 'row',
    alignItems: 'center',
    flexWrap: 'wrap',
    rowGap: space[2],
    gap: space[2],
  },
  actions: { flexDirection: 'row', gap: space[2], marginLeft: 'auto' },
  hint: { paddingHorizontal: space[4], paddingTop: space[1] },
  composer: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    gap: space[2],
    paddingVertical: space[2],
    paddingHorizontal: space[3],
    borderTopWidth: StyleSheet.hairlineWidth,
  },
  field: {
    flex: 1,
    minHeight: 44,
    maxHeight: 120,
    justifyContent: 'center',
    paddingHorizontal: space[4],
    borderRadius: 22,
    borderWidth: 1,
  },
  input: { paddingVertical: 10, paddingTop: 10 },
  iconBtn: {
    width: 44,
    height: 44,
    borderRadius: radius.pill,
    alignItems: 'center',
    justifyContent: 'center',
  },
  banner: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: space[3],
    paddingVertical: space[3],
    paddingHorizontal: space[4],
    borderRadius: radius.md,
  },
});
