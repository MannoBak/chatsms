import { Peer, Conversation, Transfer, Message, Announcement, Settings } from '../types';



const NOW = Date.now();
const MIN = 60 * 1000;
const HOUR = 60 * MIN;







export function seed() {
    return {
        peers: SEED_PEERS,
        conversations: SEED_CONVERSATIONS,
        transfers: SEED_TRANSFERS,
        messages: SEED_MESSAGES,
        announcements: SEED_ANNOUNCEMENTS,
        settings: SEED_SETTINGS,
    };
}










export const SEED_PEERS: Peer[] = [
    {
        id: 'CP-7F3A',
        name: 'Aminata Ouédraogo',
        deviceName: 'Redmi Note 12 - Aminata',
        reach: 'lan',
        signal: 3,
        distanceM: 4,
        lastSeen: NOW,
        verified: true,
        isContact: true,
    },
    {
        id: 'CP-9B12',
        name: 'Moussa Kaboré',
        deviceName: 'Samsung A14 Moussa',
        reach: 'bluetooth',
        signal: 2,
        distanceM: 15,
        lastSeen: NOW - 2 * MIN,
        verified: true,
        isContact: true,
    },
    {
        id: 'CP-4E81',
        name: 'Fatimata Sawadogo',
        deviceName: 'Tecno Spark 10',
        reach: 'bluetooth',
        signal: 1,
        distanceM: 32,
        lastSeen: NOW - 5 * MIN,
        verified: false,
        isContact: true,
    },
    {
        id: 'CP-2D09',
        name: 'Issa Traoré',
        deviceName: 'Infinix Hot 30',
        reach: 'offline',
        signal: 0,
        lastSeen: NOW - 3 * HOUR,
        verified: true,
        isContact: true,
    },
    {
        id: 'CP-8A4C',
        name: 'Inconnu (Relais)',
        deviceName: 'Itel P40',
        reach: 'bluetooth',
        signal: 2,
        distanceM: 18,
        lastSeen: NOW - 1 * MIN,
        verified: false,
        isContact: false,
    },
    {
        id: 'CP-1F6E',
        name: 'Spammer_99',
        deviceName: 'Android Device',
        reach: 'offline',
        signal: 0,
        lastSeen: NOW - 24 * HOUR,
        verified: false,
        isContact: false,
        blocked: true,
    },
];

export const SEED_CONVERSATIONS: Conversation[] = [
    {
        id: 'conv-direct-aminata',
        kind: 'direct',
        title: 'Aminata Ouédraogo',
        memberIds: ['me', 'CP-7F3A'],
        unread: 2,
        pinnedTransferId: 'tr-001',
    },
    {
        id: 'conv-direct-moussa',
        kind: 'direct',
        title: 'Moussa Kaboré',
        memberIds: ['me', 'CP-9B12'],
        unread: 0,
    },
    {
        id: 'conv-room-quartier',
        kind: 'room',
        title: 'Coordination Quartier & Marché',
        memberIds: ['me', 'CP-7F3A', 'CP-9B12', 'CP-4E81', 'CP-2D09'],
        unread: 1,
        pinnedTransferId: 'tr-003',
    },
    {
        id: 'conv-direct-issa',
        kind: 'direct',
        title: 'Issa Traoré',
        memberIds: ['me', 'CP-2D09'],
        unread: 0,
    },
];

export const SEED_TRANSFERS: Transfer[] = [
    {
        id: 'tr-001',
        conversationId: 'conv-direct-aminata',
        peerId: 'CP-7F3A',
        name: 'Liste_Fournitures_Scolaires_2026.pdf',
        sizeMb: 2.4,
        progress: 1,
        state: 'done',
        direction: 'in',
        transport: 'lan',
    },
    {
        id: 'tr-002',
        conversationId: 'conv-direct-aminata',
        peerId: 'CP-7F3A',
        name: 'Archive_Photos_Reunion.zip',
        sizeMb: 48.5,
        progress: 0.64,
        state: 'transferring',
        direction: 'out',
        transport: 'lan',
    },
    {
        id: 'tr-003',
        conversationId: 'conv-room-quartier',
        peerId: 'CP-9B12',
        name: 'Carte_Points_Eau_HorsLigne.mbtiles',
        sizeMb: 112.0,
        progress: 0.35,
        state: 'paused',
        direction: 'in',
        transport: 'bluetooth',
    },
    {
        id: 'tr-004',
        conversationId: 'conv-direct-moussa',
        peerId: 'CP-9B12',
        name: 'Manuel_Solaire_Installation.pdf',
        sizeMb: 15.2,
        progress: 0,
        state: 'offered',
        direction: 'in',
        transport: 'bluetooth',
    },
    {
        id: 'tr-005',
        conversationId: 'conv-direct-issa',
        peerId: 'CP-2D09',
        name: 'Rapport_Stock.xlsx',
        sizeMb: 1.1,
        progress: 0.12,
        state: 'failed',
        direction: 'out',
        transport: 'bluetooth',
    },
];

export const SEED_MESSAGES: Message[] = [
    // --- Conversation avec Aminata (conv-direct-aminata) ---
    {
        id: 'msg-101',
        conversationId: 'conv-direct-aminata',
        authorId: 'CP-7F3A',
        text: 'Bonjour ! Tu es connecté sur le même point Wi-Fi local ?',
        createdAt: NOW - 45 * MIN,
        status: 'read',
        transport: 'lan',
    },
    {
        id: 'msg-102',
        conversationId: 'conv-direct-aminata',
        authorId: 'me',
        text: 'Oui, je te vois en LAN avec un très bon signal.',
        createdAt: NOW - 42 * MIN,
        status: 'read',
        transport: 'lan',
    },
    {
        id: 'msg-103',
        conversationId: 'conv-direct-aminata',
        authorId: 'CP-7F3A',
        text: 'Parfait, je t’envoie le PDF des fournitures maintenant.',
        attachment: { transferId: 'tr-001' },
        createdAt: NOW - 10 * MIN,
        status: 'delivered',
        transport: 'lan',
    },
    {
        id: 'msg-104',
        conversationId: 'conv-direct-aminata',
        authorId: 'CP-7F3A',
        voice: {
            durationS: 14,
            bars: [0.2, 0.5, 0.8, 0.9, 0.4, 0.7, 0.6, 0.3, 0.8, 0.5, 0.2, 0.4],
        },
        createdAt: NOW - 3 * MIN,
        status: 'delivered',
        transport: 'lan',
    },

    // --- Conversation avec Moussa (conv-direct-moussa) ---
    {
        id: 'msg-201',
        conversationId: 'conv-direct-moussa',
        authorId: 'me',
        text: 'Salut Moussa, tu as pu récupérer le guide pour les panneaux ?',
        createdAt: NOW - 25 * MIN,
        status: 'read',
        transport: 'bluetooth',
    },
    {
        id: 'msg-202',
        conversationId: 'conv-direct-moussa',
        authorId: 'CP-9B12',
        text: 'Oui ! Je te le propose en transfert Bluetooth, accepte quand tu es prêt.',
        attachment: { transferId: 'tr-004' },
        createdAt: NOW - 12 * MIN,
        status: 'read',
        transport: 'bluetooth',
    },

    // --- Salon de groupe (conv-room-quartier) ---
    {
        id: 'msg-301',
        conversationId: 'conv-room-quartier',
        authorId: 'CP-2D09',
        text: 'Le camion de ravitaillement est arrivé au grand marché.',
        createdAt: NOW - 2 * HOUR,
        status: 'read',
        transport: 'bluetooth',
        relayedBy: ['CP-8A4C', 'CP-9B12'], // Message relayé via maillage
    },
    {
        id: 'msg-302',
        conversationId: 'conv-room-quartier',
        authorId: 'me',
        voice: {
            durationS: 8,
            bars: [0.3, 0.6, 0.9, 0.7, 0.5, 0.4, 0.8, 0.3],
        },
        createdAt: NOW - 1 * HOUR,
        status: 'delivered',
        transport: 'bluetooth',
    },
    {
        id: 'msg-303',
        conversationId: 'conv-room-quartier',
        authorId: 'CP-4E81',
        text: 'Merci pour l’info, je fais passer le message autour de moi.',
        createdAt: NOW - 6 * MIN,
        status: 'delivered',
        transport: 'bluetooth',
        relayedBy: ['CP-9B12'],
    },

    // --- Conversation avec Issa (hors-ligne / en attente) ---
    {
        id: 'msg-401',
        conversationId: 'conv-direct-issa',
        authorId: 'me',
        text: 'Fais-moi signe dès que tu repasses près de la place.',
        createdAt: NOW - 15 * MIN,
        status: 'queued', // En attente de proximité Bluetooth/LAN
    },
    {
        id: 'msg-402',
        conversationId: 'conv-direct-issa',
        authorId: 'me',
        text: 'Le transfert du fichier Excel a échoué, tu t’es éloigné trop vite.',
        attachment: { transferId: 'tr-005' },
        createdAt: NOW - 14 * MIN,
        status: 'failed',
        transport: 'bluetooth',
    },
];

export const SEED_ANNOUNCEMENTS: Announcement[] = [
    {
        id: 'ann-01',
        authorName: 'Comité Local Koudougou',
        text: 'Réunion communautaire ce soir à 18h30 devant le centre culturel. Pensez à activer le relais Bluetooth.',
        createdAt: NOW - 50 * MIN,
        relayCount: 14,
        audience: 'everyone',
    },
    {
        id: 'ann-02',
        authorName: 'Aminata Ouédraogo',
        text: 'J’ai partagé les nouveaux horaires de permanence médicale dans le salon du quartier.',
        createdAt: NOW - 4 * HOUR,
        relayCount: 6,
        audience: 'contacts',
    },
    {
        id: 'ann-03',
        authorName: 'Moussa Kaboré',
        text: 'Coupure d’électricité prévue secteur 4 jusqu’à 20h, économisez vos batteries.',
        createdAt: NOW - 6 * HOUR,
        relayCount: 23,
        audience: 'everyone',
    },
];

export const SEED_SETTINGS: Settings = {
    deviceName: 'Mon Téléphone (CP-001A)',
    bluetooth: true,
    lan: true,
    visibility: 'everyone',
    askBeforeReceiving: true,
    relayForOthers: true,
    appLock: false,
    hidePreviews: false,
    ephemeral: '7d',
    language: 'fr',
    textScale: 3, // échelle 1..5 (3 = normal)
    readAloud: false,
    batterySaver: false,
    onboarded: true,
};






// Objet global prêt à l'emploi pour initialiser votre store (Zustand, Redux, Context, etc.)
