import React from 'react';
import { SectionList, StyleSheet, View } from 'react-native';
import { useTheme } from '../theme/ThemeContext';
import { radius, space } from '../theme/tokens';
import { Icon } from '../component/Icon';
import { Txt } from '../component/Txt';
import { Screen, Header, SectionTitle } from '../component/Layout';
import { seed } from '../services/seed';
import { Peer } from '../types';

import { PeerItem } from '../component/Peer';

const demo = seed();

export default function ContactsScreen() {

    const all = Object.values(demo.peers);
    const contacts = all.filter((p) => p.isContact);
    const nonContacts = all.filter((p) => !p.isContact);

    const sections = [
        { title: 'Contacts', data: contacts },
        { title: 'Autres', data: nonContacts },
    ];


    const subtitle = (p: Peer) => {
        if (p.blocked) return 'Bloqué';
        if (p.reach === 'offline') return 'Hors de portée';
        if (p.reach === 'lan') return 'Réseau local';
        if (p.reach === 'bluetooth') return 'Bluetooth';
        return '';
    };


    return (
        <Screen>
            <Header title="Mes contacts proches" subtitle="Liste de vos contacts proches" />

            <SectionList
                sections={sections}
                keyExtractor={(item) => item.id}
                renderItem={({ item }) => (
                    <PeerItem name={item.name} subtitle={subtitle(item)} reach={item.reach} />
                )}
                renderSectionHeader={({ section: { title } }) => (
                    <SectionTitle>{title}</SectionTitle>
                )}
            />
        </Screen>
    );
}

const styles = StyleSheet.create({
    header: {
        padding: space[4],
    },
});
