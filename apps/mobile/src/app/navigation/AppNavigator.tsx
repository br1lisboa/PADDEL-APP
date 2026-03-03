import { useAuth } from "../providers/auth-provider";
import ScreenLayout from "../../shared/components/screen-layout";
import { Text } from "react-native-paper";
import AuthStack from "./AuthStack";
import AppStack from "./AppStack";

function AppNavigator() {
  const { isAuthenticated, isLoading } = useAuth();

  if (!isLoading) return <Loading />;

  if (!isAuthenticated) return <AuthStack />;

  return <AppStack />;
}

export default AppNavigator;

function Loading() {
  return (
    <ScreenLayout>
      <Text>Cargando...</Text>
    </ScreenLayout>
  );
}
