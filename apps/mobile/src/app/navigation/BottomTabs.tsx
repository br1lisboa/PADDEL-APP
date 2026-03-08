import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { BottomTabStackParamList } from "./types";
import { Ionicons } from "@expo/vector-icons";
import { BOTTOM_TAB_ITEMS } from "./constants/bottom-tab";
import { colors } from "../../shared/theme/token";

const Tabs = createBottomTabNavigator<BottomTabStackParamList>();

export const BottomTabs = () => {
  return (
    <Tabs.Navigator screenOptions={{ headerShown: false }}>
      {BOTTOM_TAB_ITEMS.map(({ name, component, icon, label }) => (
        <Tabs.Screen
          key={name}
          name={name}
          component={component}
          options={{
            tabBarActiveTintColor: colors.primary,
            tabBarInactiveTintColor: colors.textSecondary,
            tabBarIcon: ({ color }) => {
              return <Ionicons name={icon} size={24} color={color} />;
            },
            tabBarLabel: label,
          }}
        />
      ))}
    </Tabs.Navigator>
  );
};

export default BottomTabs;
