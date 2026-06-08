import { StyleSheet } from "react-native";
import Text from "../text";
import { fontFamily, fontSize, fontWeight, spacing } from "../../theme/token";

const ScreenTitle = ({ title }: { title: string }) => {
  return <Text style={style.title}>{title}</Text>;
};

const style = StyleSheet.create({
  title: {
    fontSize: fontSize.xl,
    fontFamily: fontFamily.medium,
    fontWeight: fontWeight.medium,
    paddingVertical: spacing.xs,
    lineHeight: fontSize.xxl,
  },
});

export default ScreenTitle;
