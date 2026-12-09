export type Transport = 'bluetooth' | 'lan';
export type Reach = Transport | 'offline';

export interface Peer {
  id: string; // identifiant court de l'appareil, ex. CP-7F3A
  name: string;
  deviceName?: string;
  reach: Reach;
  signal: 0 | 1 | 2 | 3;
  distanceM?: number; // distance estimée d'après le signal
  lastSeen?: number; // horodatage ms
  verified: boolean; // code de vérification comparé
  isContact: boolean;
  blocked?: boolean;
}

export type MessageStatus = 'queued' | 'sent' | 'delivered' | 'read' | 'failed';

export interface Attachment {
  transferId: string;
}

export interface Message {
  id: string;
  conversationId: string;
  authorId: string; // 'me' pour les messages envoyés
  text?: string;
  voice?: { durationS: number; bars: number[] };
  attachment?: Attachment;
  createdAt: number;
  status: MessageStatus;
  transport?: Transport;
  relayedBy?: string[]; // ids des relais
}

export type ConversationKind = 'direct' | 'room';

export interface Conversation {
  id: string;
  kind: ConversationKind;
  title: string;
  memberIds: string[];
  unread: number;
  pinnedTransferId?: string;
}

export type TransferState =
  | 'offered'
  | 'transferring'
  | 'paused'
  | 'done'
  | 'failed'
  | 'waiting';

export interface Transfer {
  id: string;
  conversationId: string;
  peerId: string;
  name: string;
  sizeMb: number;
  progress: number; // 0..1
  state: TransferState;
  direction: 'in' | 'out';
  transport: Transport;
}

export interface Announcement {
  id: string;
  authorName: string;
  text: string;
  createdAt: number;
  relayCount: number;
  audience: 'everyone' | 'contacts';
}

export interface Settings {
  deviceName: string;
  bluetooth: boolean;
  lan: boolean;
  visibility: 'everyone' | 'contacts' | 'hidden';
  askBeforeReceiving: boolean;
  relayForOthers: boolean;
  appLock: boolean;
  hidePreviews: boolean;
  ephemeral: 'never' | '24h' | '7d' | '30d';
  language: 'fr' | 'mos' | 'dyu' | 'ff' | 'en';
  textScale: number; // 1..5
  readAloud: boolean;
  batterySaver: boolean;
  onboarded: boolean;
}
