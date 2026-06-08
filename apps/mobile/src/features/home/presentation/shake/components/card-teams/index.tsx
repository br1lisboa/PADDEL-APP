import { StyleSheet, View } from "react-native";
import Chip from "../../../../../../shared/components/chip";
import Avatar from "../../../../../../shared/components/avatar";
import Text from "../../../../../../shared/components/text";
import { memo } from "react";
import {
  borderRadius,
  borderWidth,
  colors,
  shadows,
  spacing,
} from "../../../../../../shared/theme/token";

type CardPlayerProps = {
  name: string;
  variant: "normal" | "gray";
};
function CardPlayer(prop: CardPlayerProps) {
  return (
    <View style={styles.card_player_container}>
      <Avatar
        name={prop.name}
        customAvatarStyle={
          prop.variant === "gray" ? styles.avatar_disabled : null
        }
        customTextStyle={
          prop.variant === "gray" ? styles.avatar_text_disabled : null
        }
      />
      <Text>{prop.name}</Text>
    </View>
  );
}

type CardContainerProps = {
  children: React.ReactNode;
};
function CardContainer(props: CardContainerProps) {
  return <View style={styles.container}>{props.children}</View>;
}

type TeamProps = "A" | "B";

type CardTeamEmptyProps = {
  variant: "empty";
  team: TeamProps;
};

type CardTeamShuffledProps = {
  variant: "shuffled";
  team: TeamProps;
  player_a: string;
  player_b: string;
};

type CardTeamProps = CardTeamEmptyProps | CardTeamShuffledProps;
const CardTeam = (props: CardTeamProps) => {
  if (props.variant === "empty") {
    return (
      <CardContainer>
        <Chip mode="outlined">Equipo {props.team}</Chip>
        <View style={styles.card_names_container}>
          <CardPlayer name={"Jugador"} variant="gray" />

          <CardPlayer name={"Jugador"} variant="gray" />
        </View>
      </CardContainer>
    );
  }

  return (
    <CardContainer>
      <Chip>Equipo {props.team}</Chip>
      <View style={styles.card_names_container}>
        <CardPlayer name={props.player_a} variant="normal" />

        <CardPlayer name={props.player_b} variant="normal" />
      </View>
    </CardContainer>
  );
};

const styles = StyleSheet.create({
  container: {
    gap: spacing.md,
    borderColor: colors.textDisabled,
    borderRadius: borderRadius.lg,
    borderWidth: borderWidth.sm,
    boxShadow: shadows.lg,
    borderCurve: "continuous",
    padding: spacing.md,
    alignItems: "center",
  },

  card_player_container: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-around",
    gap: spacing.xs,
  },

  card_names_container: {
    alignItems: "flex-start",
    gap: spacing.xs,
  },

  avatar_disabled: {
    backgroundColor: colors.textInverse,
  },

  avatar_text_disabled: {
    color: colors.textDisabled,
  },
});

export default memo(CardTeam);
