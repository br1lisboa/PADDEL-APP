import { StyleProp, StyleSheet, ViewStyle } from "react-native";
import { spacing } from "../../theme/token";
import { SafeAreaView } from "react-native-safe-area-context";

type ScreenLayoutProps = {
  children: React.ReactNode;
  customStyle?: StyleProp<ViewStyle>;
};

function ScreenLayout({ children, customStyle }: ScreenLayoutProps) {
  return (
    <SafeAreaView style={[style.container, customStyle]}>
      {children}
    </SafeAreaView>
  );
}

const style = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: spacing.md,
  },
});

export default ScreenLayout;
