import { ComponentProps } from "react";
import Friends from "../../../features/friends";
import History from "../../../features/history";
import Home from "../../../features/home";
import ProfileNavigator from "../../../features/profile";
import { BottomTabStackParamList } from "../types";
import { Ionicons } from "@expo/vector-icons";

type BottomTabItems = {
  name: keyof BottomTabStackParamList;
  label: string;
  component: () => React.JSX.Element;
  icon: ComponentProps<typeof Ionicons>["name"];
}[];

export const BOTTOM_TAB_ITEMS = [
  {
    name: "home",
    label: "Home",
    component: Home,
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
