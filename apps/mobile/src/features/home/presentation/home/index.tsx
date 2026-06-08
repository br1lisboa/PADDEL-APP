import { Platform, ScrollView, StyleSheet, View } from "react-native";
import { colors, fontSize, spacing } from "../../../../shared/theme/token";
import ScreenLayout from "../../../../shared/components/screen-layout";
import {
  Feather,
  FontAwesome6,
  MaterialCommunityIcons,
} from "@expo/vector-icons";
import Button from "../../../../shared/components/button";
import Text from "../../../../shared/components/text";
import { Card, Chip } from "react-native-paper";
import { useRequiredUser } from "../../application/useRequiredUser";
import HeaderHome from "./components/header-home";
import ActionCard from "./components/action-card";
import StaticsCard from "../../../../shared/statics-card";
import MatchCard from "../../../../shared/components/match-card";
import { useNavigation } from "@react-navigation/native";

const isIos = Platform.OS === "ios";

const ShuffleIcon = () => (
  <FontAwesome6 name="shuffle" size={24} color="black" />
);

function Home() {
  const { user } = useRequiredUser();

  const { navigate } = useNavigation();

  return (
    <ScreenLayout customStyle={style.container}>
      <HeaderHome name={user?.name} />

      <Button onPress={() => navigate("shake")} icon={ShuffleIcon}>
        Armar equipos
      </Button>

      <View style={style.card_actions_container}>
        {CARD_ACTIONS.map(({ icon, text }) => (
          <ActionCard icon={icon} text={text} key={text} />
        ))}
      </View>

      <View style={style.section_container}>
        <Text style={style.section_title}>Tus estadísticas</Text>

        <View style={style.card_statics_container}>
          {CARD_STATISTICS.map(({ text, label }) => (
            <StaticsCard number={String(text)} label={label} key={label} />
          ))}
        </View>
      </View>

      <ScrollView>
        <View style={style.section_container}>
          <Text style={style.section_title}>Últimos partidos</Text>

          <MatchCard />

          <MatchCard />
        </View>
      </ScrollView>
    </ScreenLayout>
  );
}

const style = StyleSheet.create({
  container: {
    paddingTop: spacing.xxl,
    gap: spacing.xl,
  },

  card_actions_container: {
    flexDirection: "row",
    justifyContent: isIos ? "space-between" : "space-around",
    gap: spacing.md,
  },

  section_container: {
    gap: spacing.sm,
  },

  section_title: {
    fontSize: fontSize.lg,
  },

  card_statics_container: {
    flexDirection: "row",
    justifyContent: "space-between",
    gap: spacing.sm,
  },
});

export default Home;

const CARD_ACTIONS = [
  {
    icon: <Feather name="users" size={24} color="black" />,
    text: "Mis amigos",
    action: () => {},
  },
  {
    icon: (
      <MaterialCommunityIcons
        name="map-marker-outline"
        size={24}
        color="black"
      />
    ),
    text: "Pistas cerca",
    action: () => {},
  },
];

const CARD_STATISTICS = [
  {
    text: 12,
    label: "Partidos",
  },
  {
    text: 8,
    label: "Victorias",
  },
  {
    text: 3,
    label: "Racha",
  },
];
