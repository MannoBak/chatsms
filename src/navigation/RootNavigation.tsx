import React from 'react';

import { NavigationContainer,DarkTheme, DefaultTheme  } from "@react-navigation/native"
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs"
import  ContactsScreen  from '../screens/ContactsScreen'
import ParametresScreen  from '../screens/ParametresScreen'
import  ConversationsScreen  from '../screens/ConversationsScreen'

import { useTheme } from '../theme/ThemeContext';
import { Icon, IconName } from '../component/Icon';
import { TabParamList } from './types';
import { size } from '../theme/tokens';


const Tab = createBottomTabNavigator<TabParamList>();

const TAB_ICONS : Record<keyof TabParamList, IconName> = {
    Contacts: 'user',
    Conversations: 'chat',
    Parametres: 'settings',
};


function tabIcon(name: keyof TabParamList) {
    return({ focused, color }: { focused: boolean; color: string }) => (
        <Icon name={TAB_ICONS[name]} size={22} color={color} />   
    );
}


export default function RootNavigation() {
    const { name, colors } = useTheme();

    const base = name === 'dark' ? DarkTheme : DefaultTheme;
    const theme = {
        ...base,
        colors: {
            ...base.colors,
            background: colors.surface,
            card: colors.surfaceRaised,
            text: colors.ink,
            border: colors.line,
            notification: colors.laterite,
        },
    };

    return (
        <NavigationContainer theme={theme}>
                <Tab.Navigator
                    screenOptions={({ route }) => ({
                        tabBarIcon: tabIcon(route.name),
                        tabBarActiveTintColor: colors.laterite,
                        tabBarInactiveTintColor: colors.inkMuted,
                        headerShown: false,
                        tabBarStyle: {
                            backgroundColor: colors.surfaceRaised,
                            borderTopColor: colors.line,
                           
                        },
                    })}             
            
            >
                <Tab.Screen name="Contacts" component={ContactsScreen} />
                <Tab.Screen name="Conversations" component={ConversationsScreen} />
                <Tab.Screen name="Parametres" component={ParametresScreen} />
            </Tab.Navigator>
        </NavigationContainer>
    )
}