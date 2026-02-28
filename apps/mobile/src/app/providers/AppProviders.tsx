import { PaperProvider } from "react-native-paper";
import { SafeAreaProvider } from "react-native-safe-area-context";
import { appTheme } from "../../shared/theme/theme";
import { NavigationContainer } from "@react-navigation/native";

export function AppProviders({ children }: { children: React.ReactNode }) {
  return (
    <SafeAreaProvider>
      <PaperProvider theme={appTheme}>
        <NavigationContainer>{children}</NavigationContainer>
      </PaperProvider>
    </SafeAreaProvider>
  );
}
