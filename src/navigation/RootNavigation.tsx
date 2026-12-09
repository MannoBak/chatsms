import React from 'react';
import { NavigationContainer } from "@react-navigation/native"
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs"
import  Contact  from '../screens/Contact'
import Parametre  from '../screens/Parametre'
import  Conversation  from '../screens/Conversation'

const Tab = createBottomTabNavigator();

export default function RootNavigation() {
    return (
        <NavigationContainer>
            <Tab.Navigator>
                <Tab.Screen name="Contact" component={Contact} />
                <Tab.Screen name="Conversation" component={Conversation} />
                <Tab.Screen name="Parametre" component={Parametre} />
            </Tab.Navigator>
        </NavigationContainer>
    )
}