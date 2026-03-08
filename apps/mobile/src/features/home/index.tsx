import { Platform, StyleSheet, View } from "react-native";
import { colors, fontSize, spacing } from "../../shared/theme/token";
import ScreenLayout from "../../shared/components/screen-layout";
import ScreenTitle from "../../shared/components/screen-title";
import { useAuth } from "../../app/providers/auth-provider";
import {
  Feather,
  FontAwesome6,
  MaterialCommunityIcons,
} from "@expo/vector-icons";
import Button from "../../shared/components/button";
import Text from "../../shared/components/text";
import { Card, Chip } from "react-native-paper";
import { ComponentProps } from "react";
import { useRequiredUser } from "./application/useRequiredUser";

const isIos = Platform.OS === "ios";
const ShuffleIcon = () => (
  <FontAwesome6 name="shuffle" size={24} color="black" />
);

function Header({ name }: { name: string }) {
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

function ActionCard({
  text,
  icon,
}: {
  text: string;
  icon:
    | ComponentProps<typeof MaterialCommunityIcons>["name"]
    | ComponentProps<typeof Feather>["name"];
}) {
  return (
    <Card mode="outlined" key={text} style={style.card_action}>
      <Card.Content style={style.card_action_content}>
        {icon}
        <Text>{text}</Text>
      </Card.Content>
    </Card>
  );
}

function Home() {
  const { user } = useRequiredUser();

  return (
    <ScreenLayout customStyle={style.container}>
      <Header name={user?.name} />

      <Button icon={ShuffleIcon}>Armar equipos</Button>

      <View
        style={{
          flexDirection: "row",
          justifyContent: isIos ? "space-between" : "space-around",
        }}
      >
        {CARD_ACTIONS.map(({ icon, text }) => (
          <ActionCard icon={icon} text={text} key={text} />
        ))}
      </View>

      <Text
        style={{
          fontSize: fontSize.lg,
        }}
      >
        Tus estadísticas
      </Text>

      <View
        style={{
          flexDirection: "row",
          justifyContent: "space-between",
        }}
      >
        {CARD_STATISTICS.map(({ color, text, label }) => (
          <Card
            key={label}
            mode="outlined"
            style={{
              width: 100,
            }}
          >
            <Card.Content
              style={{
                gap: spacing.md,
                alignItems: "center",
              }}
            >
              <Text style={{ color, fontSize: fontSize.xl }}>{text}</Text>
              <Text>{label}</Text>
            </Card.Content>
          </Card>
        ))}
      </View>

      <Text
        style={{
          fontSize: fontSize.lg,
        }}
      >
        Últimos partidos
      </Text>

      <Card mode="outlined">
        <Card.Content
          style={{
            gap: spacing.md,

            flexDirection: "column",
          }}
        >
          <View
            style={{
              flexDirection: "row",
              justifyContent: "space-between",
              alignItems: "center",
            }}
          >
            <Text>ASD</Text>

            <Chip mode="outlined">Example Chip</Chip>
          </View>

          <View
            style={{
              flexDirection: "row",
              justifyContent: "space-evenly",
              alignItems: "center",
            }}
          >
            <View
              style={{
                alignItems: "center",
              }}
            >
              <Text>Carlos y Luis</Text>
              <Text>Equipo A</Text>
            </View>

            <Chip mode="outlined">6-4 6-3</Chip>

            <View
              style={{
                alignItems: "center",
              }}
            >
              <Text>Carlos y Luis</Text>
              <Text>Equipo A</Text>
            </View>
          </View>
        </Card.Content>
      </Card>
    </ScreenLayout>
  );
}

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
    color: colors.primary,
    label: "Partidos",
  },
  {
    text: 8,
    color: colors.textPrimary,
    label: "Victorias",
  },
  {
    text: 3,
    color: colors.primary,
    label: "Racha",
  },
];

const style = StyleSheet.create({
  container: {
    paddingTop: spacing.xxl,
    gap: spacing.lg,
  },

  header: {
    flexDirection: "row",
    gap: spacing.md,
    alignItems: "center",
  },

  card_action: {
    width: 175,
  },

  card_action_content: {
    gap: spacing.md,
  },
});

export default Home;
