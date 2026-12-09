import React from 'react';
import { StyleSheet, View } from 'react-native';
import { useTheme } from '../theme/ThemeContext';
import { radius, space } from '../theme/tokens';
import { Icon } from '../component/Icon';
import { Txt } from '../component/Txt';
import { Screen, Header } from '../component/Layout';

export default function ContactsScreen() {
    return (
        <Screen>
            <Header title="Mes contacts proches" subtitle="Liste de vos contacts proches" />

            <Txt variant="body" style={{ padding: space[4] }}>
                Cette fonctionnalité est en cours de développement. Vous pourrez bientôt voir vos contacts proches et échanger avec eux.
            </Txt>

            <View style={styles.header}>
                <Icon name="nearby" size={64} color={useTheme().colors.inkMuted} />
            </View> 
        </Screen>
    );
}

const styles = StyleSheet.create({
    header: {
        padding: space[4],
    },
});
