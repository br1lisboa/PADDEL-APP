import { StyleSheet, View } from "react-native";
import { spacing } from "../../../../../../shared/theme/token";
import ScreenTitle from "../../../../../../shared/components/screen-title";
import { MaterialCommunityIcons } from "@expo/vector-icons";

function HeaderHome({ name }: { name: string }) {
  return (
    <View style={style.header}>
      <ScreenTitle title={`Hola, ${name}`} />

      <MaterialCommunityIcons
        name="hand-wave-outline"
        size={24}
        color="black"
      />
    </View>
  );
}

const style = StyleSheet.create({
  header: {
    flexDirection: "row",
    gap: spacing.md,
    alignItems: "center",
  },
});

export default HeaderHome;
