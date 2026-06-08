import { StyleSheet, View } from "react-native";
import {
  borderRadius,
  colors,
  fontSize,
  spacing,
} from "../../../../../shared/theme/token";
import Text from "../../../../../shared/components/text";
import Button from "../../../../../shared/components/button";
import { MaterialIcons } from "@expo/vector-icons";
import { memo } from "react";
import Avatar from "../../../../../shared/components/avatar";

const ShuffleIconChart = () => (
  <MaterialIcons name="ssid-chart" size={24} color={colors.textPrimary} />
);

const FriendCard = ({
  name,
  matchTogether,
}: {
  name: string;
  matchTogether: number;
}) => {
  return (
    <View style={style.container}>
      <View style={style.container_right}>
        <Avatar name={name} />

        <View>
          <Text>{name}</Text>
          <Text style={style.text_match}>
            Partidos jugados: {matchTogether}
          </Text>
        </View>
      </View>
      <Button mode="text" icon={ShuffleIconChart}>
        Est.
      </Button>
    </View>
  );
};

const style = StyleSheet.create({
  container: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  container_right: {
    flexDirection: "row",
    gap: spacing.md,
  },

  text_match: {
    fontSize: fontSize.xs,
    color: colors.textSecondary,
  },
});

export default memo(FriendCard);
