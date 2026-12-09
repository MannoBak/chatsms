import type { NavigatorScreenParams } from '@react-navigation/native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';



// Conacts
// Conversations``
// Parametres 

export type TabParamList = {
    Contacts: undefined;
    Conversations: undefined;
    Parametres: undefined;
};

export type RootStackParamList = {
    Bienvenue: undefined;
    Tabs: NavigatorScreenParams<TabParamList>;
    Conversation: { conversationId: string };
    Partage: { conversationId: string };
    Appairage: { peerId: string };
    Relais: undefined;
    Transferts: undefined;
    Radar: undefined;
    Annonce: undefined;
    Securite: undefined;
    Langue: undefined;
};


export type RootStackScreenProps<T extends keyof RootStackParamList> = NativeStackScreenProps<RootStackParamList, T>;

declare global {
    namespace ReactNavigation {
        interface RootParamList extends RootStackParamList { }
    }
}