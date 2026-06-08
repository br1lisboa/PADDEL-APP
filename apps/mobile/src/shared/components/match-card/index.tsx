import { Card, Chip } from "react-native-paper";

import { StyleSheet, View } from "react-native";
import { FontAwesome5 } from "@expo/vector-icons";
import Text from "../text";
import Divider from "../divider";
import { borderRadius, colors, spacing } from "../../theme/token";

type TeamsProps = string[];

type MatchCardProps = {
  date: string;
  status: "win" | "loose";
  team_a: TeamsProps;
  team_b: TeamsProps;
};

function MatchCard() {
  return (
    <Card mode="outlined">
      <View style={styles.container}>
        <View style={styles.header}>
          <View style={styles.header_right}>
            <FontAwesome5 name="calendar" size={16} color="black" />
            <Text>Hoy, 18:00</Text>
          </View>

          <Chip mode="outlined">Victoria</Chip>
        </View>

        <Divider />

        <View style={styles.body}>
          <Teams />
          <Chip mode="outlined">6-4 6-3 6-3</Chip>
          <Teams />
        </View>
      </View>
    </Card>
  );
}

function Teams() {
  return (
    <View style={styles.teams}>
      <Text>Carlos</Text>
      <Text>Luis</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: spacing.md,
    gap: spacing.sm,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  header_right: {
    flexDirection: "row",
    gap: spacing.sm,
    alignItems: "center",
  },
  body: {
    flexDirection: "row",
    justifyContent: "space-around",
    alignItems: "center",
    backgroundColor: colors.background,
    borderRadius: borderRadius.xl,
    padding: spacing.sm,
    borderCurve: "continuous",
  },
  teams: {
    alignItems: "center",
    flex: 1,
    justifyContent: "center",
  },
});

export default MatchCard;
