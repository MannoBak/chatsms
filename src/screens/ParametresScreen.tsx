import React from 'react';
import { StyleSheet, View } from 'react-native';
import { useTheme } from '../theme/ThemeContext';
import { radius, space } from '../theme/tokens';
import { Icon } from '../component/Icon';
import { Txt } from '../component/Txt';

import { Screen, Header , SectionTitle, RadioRow} from '../component/Layout';

export default function ParametresScreen() {
    const {preference, setPreference} = useTheme();


    return (
        <Screen scroll>
            <Header title="Paramètres" large />
            <View style={styles.pad}>
               <SectionTitle >
                    Thème
                </SectionTitle>
                  <RadioRow
                    label="System"
                    selected={preference === 'system'}
                    onPress={() => setPreference('system')}
                />
                <RadioRow
                    label="Sombre"
                    selected={preference === 'dark'}
                    onPress={() => setPreference('dark')}
                />
                <RadioRow
                    label="Clair"
                    selected={preference === 'light'}
                    onPress={() => setPreference('light')}
                />  

            </View>


        </Screen>
    );
}

const styles = StyleSheet.create({
    pad: {
        paddingHorizontal: space[4],
    },
    section: {
        paddingHorizontal: space[4],
    },
});
