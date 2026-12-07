import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { NavigationContainer } from "@react-navigation/native";
import Contact from "../screens/Contact";
import Conversation from "../screens/Conversation";
import Parametre from "../screens/Parametre";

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
  );
}