import { StyleSheet } from "react-native";
import { spacing } from "../../theme/token";
import { SafeAreaView } from "react-native-safe-area-context";

type ScreenLayoutProps = {
  children: React.ReactNode;
};

function ScreenLayout({ children }: ScreenLayoutProps) {
  return <SafeAreaView style={style.container}>{children}</SafeAreaView>;
}

const style = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    gap: spacing.md,
  },
});

export default ScreenLayout;
