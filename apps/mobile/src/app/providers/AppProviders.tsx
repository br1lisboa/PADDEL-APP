import { PaperProvider } from "react-native-paper";
import { SafeAreaProvider } from "react-native-safe-area-context";
import { appTheme } from "../../shared/theme/theme";
import { NavigationContainer } from "@react-navigation/native";
import { QueryProvider } from "./query-provider";
import AuthProvider from "./auth-provider";

export function AppProviders({ children }: { children: React.ReactNode }) {
  return (
    <SafeAreaProvider>
      <QueryProvider>
        <PaperProvider theme={appTheme}>
          <AuthProvider>
            <NavigationContainer>{children}</NavigationContainer>
          </AuthProvider>
        </PaperProvider>
      </QueryProvider>
    </SafeAreaProvider>
  );
}
