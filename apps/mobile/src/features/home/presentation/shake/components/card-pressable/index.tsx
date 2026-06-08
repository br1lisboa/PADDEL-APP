import { Pressable, StyleSheet } from "react-native";
import {
  borderRadius,
  borderWidth,
  colors,
  shadows,
  spacing,
} from "../../../../../../shared/theme/token";
import { AntDesign } from "@expo/vector-icons";
import Avatar from "../../../../../../shared/components/avatar";
import Text from "../../../../../../shared/components/text";
import { memo } from "react";

type CardPressableEmptyProps = {
  variant: "empty";
  onPress: () => void;
};

type CardPressablePlayerProps = {
  variant: "player";
  name: string;
  onPress: () => void;
};

type CardPressableProps = CardPressableEmptyProps | CardPressablePlayerProps;

const CardPressable = (props: CardPressableProps) => {
  if (props.variant === "empty") {
    return (
      <Pressable
        accessibilityRole="button"
        accessibilityLabel="Elegir un jugador"
        style={({ pressed }) => [
          styles.card,
          pressed ? styles.button_pressed : null,
        ]}
        onPress={props.onPress}
      >
        <AntDesign name="plus-circle" size={24} color={colors.primary} />
      </Pressable>
    );
  }

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel="Elegir un jugador"
      style={({ pressed }) => [
        styles.card,
        pressed ? styles.button_pressed : null,
      ]}
      onPress={props.onPress}
    >
      <Avatar name={props.name} />
      <Text style={styles.card_text}>{props.name}</Text>
    </Pressable>
  );
};

const styles = StyleSheet.create({
  card: {
    height: 90,
    width: 80,
    borderWidth: borderWidth.sm,
    borderRadius: borderRadius.lg,
    borderCurve: "continuous",
    borderColor: colors.primaryDark,
    boxShadow: shadows.md,
    padding: spacing.xs,
    justifyContent: "space-around",
    alignItems: "center",
  },

  card_text: {
    color: colors.textSecondary,
  },

  button_pressed: {
    backgroundColor: colors.warningLight,
  },
});

export default memo(CardPressable);
