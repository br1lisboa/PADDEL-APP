import {
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleProp,
  StyleSheet,
  ViewStyle,
} from "react-native";
import { spacing } from "../../theme/token";
import {
  SafeAreaView,
  SafeAreaViewProps,
} from "react-native-safe-area-context";
import { ScreenLoading } from "../screen-loading";

const isIos = Platform.OS === "ios";

type ScreenLayoutProps = SafeAreaViewProps & {
  children: React.ReactNode;
  customStyle?: StyleProp<ViewStyle>;
  isLoading?: boolean;
  variant?: "default" | "scrollable";
};

function ScreenLayout({
  children,
  customStyle,
  isLoading,
  variant = "default",
  ...rest
}: ScreenLayoutProps) {
  if (isLoading) return <ScreenLoading />;

  if (variant === "scrollable") {
    return (
      <KeyboardAvoidingView
        behavior={isIos ? "padding" : undefined}
        style={style.keyboard_container}
      >
        <ScrollView
          contentContainerStyle={[style.container_scrollable]}
          keyboardShouldPersistTaps="handled"
        >
          <SafeAreaView style={[style.container, customStyle]} {...rest}>
            {children}
          </SafeAreaView>
        </ScrollView>
      </KeyboardAvoidingView>
    );
  }

  return (
    <SafeAreaView style={[style.container, customStyle]} {...rest}>
      {children}
    </SafeAreaView>
  );
}

const style = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: spacing.lg,
  },

  container_scrollable: {
    flexGrow: 1,
  },

  keyboard_container: {
    flexGrow: 1,
  },
});

export default ScreenLayout;
