import { createNativeStackNavigator } from "@react-navigation/native-stack";
import Home from "./home";
import { HomeStackParamList } from "../../../app/navigation/types";
import Shake from "./shake";
import { borderRadius, colors, fontSize } from "../../../shared/theme/token";
import AddPlayer from "./add-player";

const Stack = createNativeStackNavigator<HomeStackParamList>();

const HomeNavigator = () => {
  return (
    <Stack.Navigator>
      <Stack.Screen
        name="home"
        component={Home}
        options={{ headerShown: false }}
      />

      <Stack.Screen
        name="shake"
        component={Shake}
        options={{
          title: "Armar equipos",
          headerBackTitle: "Home",
          headerStyle: {
            backgroundColor: colors.primary,
          },
          headerTitleStyle: {
            fontSize: fontSize.lg,
          },
          // headerTintColor: colors.textInverse,
          // headerTitleAlign: "center",
        }}
      />

      <Stack.Screen
        name="addPlayer"
        component={AddPlayer}
        options={{
          presentation: "formSheet",
          sheetAllowedDetents: "fitToContents",
          sheetGrabberVisible: true,
          sheetCornerRadius: borderRadius.xl,
          headerShown: false,
        }}
      />
    </Stack.Navigator>
  );
};

export default HomeNavigator;
