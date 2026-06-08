import {
  StyleProp,
  StyleSheet,
  TextProps,
  TextStyle,
  View,
  ViewStyle,
} from "react-native";
import Text from "../text";
import { borderRadius, colors, fontSize, spacing } from "../../theme/token";

type AvatarProps = {
  customAvatarStyle?: StyleProp<ViewStyle>;
  customTextStyle?: StyleProp<TextStyle>;
  name: string;
};

const Avatar = (props: AvatarProps) => {
  const name = props.name ? props.name : "-";
  return (
    <View style={[styles.avatar, props.customAvatarStyle]}>
      <Text style={[styles.avatar_text, props.customTextStyle]}>
        {name.charAt(0)}
      </Text>
    </View>
  );
};

const styles = StyleSheet.create({
  avatar: {
    backgroundColor: colors.primaryLight,
    paddingVertical: spacing.sm,
    paddingHorizontal: spacing.md,
    borderRadius: borderRadius.full,
  },

  avatar_text: {
    fontSize: fontSize.md,
    lineHeight: fontSize.xl,
  },
});

export default Avatar;
