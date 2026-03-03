export type AuthStackParamList = {
  login: undefined;
  register: undefined;
};

export type AppStackParamList = {
  home: undefined;
};

type RootStackParamList = AuthStackParamList & AppStackParamList;
declare global {
  namespace ReactNavigation {
    interface RootParamList extends RootStackParamList {}
  }
}
