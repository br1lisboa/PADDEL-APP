import { useAuth } from "../providers/auth-provider";
import ScreenLayout from "../../shared/components/screen-layout";
import { Text } from "react-native-paper";
import AuthStack from "./AuthStack";
import BottomTabs from "./BottomTabs";
import { ScreenLoading } from "../../shared/components/screen-loading";

function AppNavigator() {
  const { isAuthenticated, isLoading } = useAuth();

  if (isLoading) return <ScreenLoading />;

  if (!isAuthenticated) return <AuthStack />;

  return <BottomTabs />;
}

export default AppNavigator;
