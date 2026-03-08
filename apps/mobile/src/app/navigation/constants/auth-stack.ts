import Login from "../../../features/auth/presentation/login";
import Register from "../../../features/auth/presentation/register";
import { AuthStackParamList } from "../types";

type AuthStack = {
  name: keyof AuthStackParamList;
  component: () => React.JSX.Element;
}[];

export const AUTH_STACK = [
  {
    name: "login",
    component: Login,
  },
  {
    name: "register",
    component: Register,
  },
] satisfies AuthStack;
