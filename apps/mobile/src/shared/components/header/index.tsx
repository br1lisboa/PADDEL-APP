import { StyleProp, StyleSheet, View, ViewStyle } from "react-native";
import {
  borderRadius,
  colors,
  fontFamily,
  fontSize,
  spacing,
} from "../../theme/token";
import Text from "../text";

type HeaderType = {
  logo?: string;
  title: string;
  subTitle?: string;
  customStyles?: StyleProp<ViewStyle>;
  customLogoStyles?: StyleProp<ViewStyle>;
};

export const Header = (props: HeaderType) => {
  const { title, logo, subTitle, customStyles, customLogoStyles } = props;

  return (
    <View style={[style.container, customStyles]}>
      {logo && (
        <View style={[style.logo, customLogoStyles]}>
          <Text style={style.logoText}>{logo}</Text>
        </View>
      )}

      <Text style={style.title}>{title}</Text>

      {subTitle && <Text style={style.subTitle}>{subTitle}</Text>}
    </View>
  );
};

const style = StyleSheet.create({
  container: {
    justifyContent: "center",
    alignItems: "center",
    gap: spacing.md,
  },

  logo: {
    width: 80,
    height: 80,
    backgroundColor: colors.primary,
    borderRadius: borderRadius.lg,

    justifyContent: "center",
    alignItems: "center",
  },

  logoText: {
    fontSize: fontSize.xl,
    fontFamily: fontFamily.bold,
    lineHeight: fontSize.xxl,
  },

  title: {
    fontSize: fontSize.xl,
    fontFamily: fontFamily.bold,
    lineHeight: fontSize.xxl,
  },

  subTitle: {
    fontSize: fontSize.lg,
  },
});
