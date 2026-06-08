import { ComponentProps } from "react";
import Friends from "../../../features/friends/presentation";
import ProfileNavigator from "../../../features/profile/presentation";
import { BottomTabStackParamList } from "../types";
import { Ionicons } from "@expo/vector-icons";
import History from "../../../features/history/presentation";
import HomeNavigator from "../../../features/home/presentation";

type BottomTabItems = {
  name: keyof BottomTabStackParamList;
  label: string;
  component: () => React.JSX.Element;
  icon: ComponentProps<typeof Ionicons>["name"];
}[];

export const BOTTOM_TAB_ITEMS = [
  {
    name: "homeMain",
    label: "Home",
    component: HomeNavigator,
    icon: "home-outline",
  },
  {
    name: "friends",
    label: "Friends",
    component: Friends,
    icon: "people-outline",
  },
  {
    name: "history",
    label: "History",
    component: History,
    icon: "bar-chart-outline",
  },
  {
    name: "profileMain",
    label: "Profile",
    component: ProfileNavigator,
    icon: "settings-outline",
  },
] satisfies BottomTabItems;
