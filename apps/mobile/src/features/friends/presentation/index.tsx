import { FlatList, ListRenderItemInfo, StyleSheet, View } from "react-native";
import ScreenLayout from "../../../shared/components/screen-layout";
import ScreenTitle from "../../../shared/components/screen-title";
import { colors, spacing } from "../../../shared/theme/token";
import { FontAwesome6, MaterialCommunityIcons } from "@expo/vector-icons";
import TextInputElement from "../../../shared/components/text-input-element";
import { TextInput } from "react-native-paper";
import Text from "../../../shared/components/text";
import Button from "../../../shared/components/button";
import Divider from "../../../shared/components/divider";
import FriendCard from "./components/friend-card";

const ShuffleIcon = () => (
  <MaterialCommunityIcons
    name="filter-variant"
    size={24}
    color={colors.textPrimary}
  />
);

const Friends = () => {
  return (
    <ScreenLayout customStyle={style.container}>
      <View style={style.header}>
        <ScreenTitle title="Mis amigos" />
        <FontAwesome6 name="circle-plus" size={36} color={colors.primary} />
      </View>

      <View>
        <TextInputElement right={<TextInput.Icon icon="magnify" />} />

        <View style={style.search}>
          <Text style={style.search_text}>6 amigos</Text>

          <Button icon={ShuffleIcon} mode="text">
            <Text>Recientes</Text>
          </Button>
        </View>
      </View>

      <FlatList
        data={dataMock}
        ItemSeparatorComponent={FriendSeparator}
        renderItem={renderFriendItem}
        keyExtractor={({ id }) => String(id)}
      />
    </ScreenLayout>
  );
};

type FriendMock = {
  name: string;
  matchTogether: number;
};

const renderFriendItem = ({ item }: ListRenderItemInfo<FriendMock>) => (
  <FriendCard matchTogether={item.matchTogether} name={item.name} />
);

const FriendSeparator = () => (
  <View style={style.body_separator}>
    <Divider />
  </View>
);

const style = StyleSheet.create({
  container: {
    paddingTop: spacing.xxl,
    gap: spacing.xl,
  },

  header: {
    flexDirection: "row",
    justifyContent: "space-between",
  },

  search: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  search_text: {
    marginLeft: spacing.md,
  },

  body_separator: {
    marginVertical: spacing.sm,
  },
});

const dataMock = [
  {
    name: "TOTO",
    id: 1,
    matchTogether: 10,
  },
  {
    name: "TOTO",
    id: 2,
    matchTogether: 10,
  },
  {
    name: "TOTO",
    id: 3,
    matchTogether: 10,
  },
  {
    name: "TOTO",
    id: 4,
    matchTogether: 10,
  },
  {
    name: "TOTO",
    id: 5,
    matchTogether: 10,
  },
  {
    name: "TOTO",
    id: 6,
    matchTogether: 10,
  },
  {
    name: "TOTO",
    id: 7,
    matchTogether: 10,
  },
  {
    name: "TOTO",
    id: 8,
    matchTogether: 10,
  },
  {
    name: "TOTO",
    id: 9,
    matchTogether: 10,
  },
  {
    name: "TOTO",
    id: 10,
    matchTogether: 10,
  },
  {
    name: "TOTO",
    id: 11,
    matchTogether: 10,
  },
  {
    name: "TOTO",
    id: 12,
    matchTogether: 10,
  },
  {
    name: "TOTO",
    id: 13,
    matchTogether: 10,
  },
  {
    name: "TOTO",
    id: 14,
    matchTogether: 10,
  },
  {
    name: "TOTO",
    id: 15,
    matchTogether: 10,
  },
];

export default Friends;
