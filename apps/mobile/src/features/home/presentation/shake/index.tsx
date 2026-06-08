import { StyleSheet, View } from "react-native";
import ScreenLayout from "../../../../shared/components/screen-layout";
import Text from "../../../../shared/components/text";
import {
  colors,
  fontSize,
  fontWeight,
  iconSize,
  spacing,
} from "../../../../shared/theme/token";
import { useState } from "react";
import Divider from "../../../../shared/components/divider";
import CardPressable from "./components/card-pressable";
import Button from "../../../../shared/components/button";
import {
  FontAwesome,
  FontAwesome6,
  MaterialCommunityIcons,
} from "@expo/vector-icons";
import CardTeams from "./components/card-teams";
import { PaperIconsProps } from "../../../../shared/theme/types";
import { RouteProp, useNavigation, useRoute } from "@react-navigation/native";
import { HomeStackParamList } from "../../../../app/navigation/types";

const ShuffleIcon = ({ ...rest }: PaperIconsProps) => (
  <FontAwesome6 name="shuffle" {...rest} />
);

const ShuffleIconPlay = ({ ...rest }: PaperIconsProps) => (
  <FontAwesome name="play-circle-o" {...rest} />
);

const ShuffleIconReload = ({ ...rest }: PaperIconsProps) => (
  <MaterialCommunityIcons name="reload" {...rest} />
);

type Player = {
  playerName: string | undefined;
  slotIndex: string;
};

const Shake = () => {
  const { navigate } = useNavigation();
  const { params } = useRoute<RouteProp<HomeStackParamList, "shake">>();
  console.log({ params });

  const [players, setPlayers] = useState<Player[]>(Array.from({ length: 4 }));

  return (
    <ScreenLayout
      edges={["bottom", "left", "right"]}
      customStyle={styles.container}
    >
      <Text style={styles.title}>
        Seleccioná 4 jugadores para armar los equipos al azar
      </Text>

      <Divider />

      <View style={styles.container_players}>
        <Text>Jugadores</Text>
        <Text style={styles.container_players_text_left}>
          {players?.length}/4
        </Text>
      </View>

      <View style={styles.container_card}>
        {players.map(({ playerName, slotIndex }) => {
          if (!playerName)
            return (
              <CardPressable
                variant="empty"
                onPress={() => navigate("addPlayer", { slotIndex })}
              />
            );

          return (
            <CardPressable
              variant="player"
              name={playerName}
              onPress={() => navigate("addPlayer", { slotIndex })}
            />
          );
        })}
        1
      </View>

      <Button
        icon={ShuffleIcon}
        // onPress={() => navigate("addPlayer", { slotIndex: String(1) })}
      >
        Sortear equipos
      </Button>

      <Text style={styles.text_shuffle}>
        Los equipos se arman de manera aleatoria.
      </Text>

      <Divider />

      <Text style={styles.title}>Resultado del sorteo</Text>

      <View style={styles.container_teams}>
        {/* <CardTeams
          variant="shuffled"
          team="A"
          player_a="Carlos"
          player_b="Olivia"
        /> */}

        <CardTeams variant="empty" team="B" />

        <CardTeams variant="empty" team="B" />
      </View>

      <View style={styles.footer}>
        <Button icon={ShuffleIconReload} style={styles.flex_1} disabled>
          Re Sortear
        </Button>
        <Button icon={ShuffleIconPlay} style={styles.flex_1} disabled>
          Jugar
        </Button>
      </View>
    </ScreenLayout>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingTop: spacing.md,
    justifyContent: "space-between",
  },

  title: {
    fontSize: fontSize.md,
  },

  container_players: {
    flexDirection: "row",
    justifyContent: "space-between",
  },

  container_players_text_left: {
    fontWeight: fontWeight.medium,
  },

  container_card: { flexDirection: "row", justifyContent: "space-between" },

  text_shuffle: {
    fontSize: fontSize.sm,
    color: colors.textSecondary,
    textAlign: "center",
  },

  container_teams: { flexDirection: "row", justifyContent: "space-evenly" },

  footer: {
    flexDirection: "row",
    gap: spacing.md,
  },

  flex_1: {
    flex: 1,
  },
});

export default Shake;
