export type AuthStackParamList = {
  login: undefined;
  register: undefined;
};

export type BottomTabStackParamList = {
  home: undefined;
  friends: undefined;
  history: undefined;
  profileMain: undefined;
};

export type ProfileStackParamList = {
  profile: undefined;
  editProfile: undefined;
};

type RootStackParamList = AuthStackParamList &
  BottomTabStackParamList &
  ProfileStackParamList;
declare global {
  namespace ReactNavigation {
    interface RootParamList extends RootStackParamList {}
  }
}
