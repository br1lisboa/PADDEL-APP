import { FlatList, ScrollView, StyleSheet, View } from "react-native";
import ScreenLayout from "../../../shared/components/screen-layout";
import ScreenTitle from "../../../shared/components/screen-title";
import { colors, fontSize, spacing } from "../../../shared/theme/token";
import Chip from "../../../shared/components/chip";
import StaticsCard from "../../../shared/statics-card";
import MatchCard from "../../../shared/components/match-card";

const History = () => {
  return (
    <ScreenLayout customStyle={style.container}>
      <ScreenTitle title="Historial" />

      <View style={style.chip_container}>
        <Chip>Todos</Chip>
        <Chip mode="outlined">Victorias</Chip>
        <Chip mode="outlined">Derrotas</Chip>
      </View>

      <View style={style.rates_container}>
        <StaticsCard
          customStylesText={style.text_base}
          customStylesSubText={style.sub_text}
          customStylesContainer={style.container_card}
          label="Jugados"
          number={"12"}
        />
        <StaticsCard
          customStylesText={style.text_win}
          customStylesSubText={style.sub_text}
          customStylesContainer={style.container_card}
          label="Ganados"
          number={"8"}
        />
        <StaticsCard
          customStylesText={style.text_loose}
          customStylesSubText={style.sub_text}
          customStylesContainer={style.container_card}
          label="Perdidos"
          number={"10"}
        />
        <StaticsCard
          customStylesText={style.text_rate}
          customStylesSubText={style.sub_text}
          customStylesContainer={style.container_card}
          label="Win rate"
          number={"4%"}
        />
      </View>

      <FlatList
        contentContainerStyle={style.match_container}
        data={[1, 2, 3, 4, 5, 6]}
        renderItem={renderItem}
        keyExtractor={(item) => String(item)}
      />
    </ScreenLayout>
  );
};

const renderItem = () => <MatchCard />;

const FONTSIZE_CARDS = { number: fontSize.md, subTitle: fontSize.xs };

const style = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: spacing.xxl,
    gap: spacing.md,
  },

  chip_container: {
    flexDirection: "row",
    justifyContent: "flex-start",
    gap: spacing.md,
  },

  rates_container: {
    flexDirection: "row",
    justifyContent: "flex-start",
    gap: spacing.md,
  },

  match_container: {
    gap: spacing.sm,
  },

  container_card: {
    gap: spacing.xs,
  },

  text_base: {
    fontSize: FONTSIZE_CARDS["number"],
    color: colors.textPrimary,
  },

  text_win: {
    fontSize: FONTSIZE_CARDS["number"],
    color: colors.success,
  },

  text_loose: {
    fontSize: FONTSIZE_CARDS["number"],
    color: colors.error,
  },

  text_rate: {
    fontSize: FONTSIZE_CARDS["number"],
  },

  sub_text: {
    fontSize: FONTSIZE_CARDS["subTitle"],
    color: colors.textSecondary,
  },
});

export default History;
