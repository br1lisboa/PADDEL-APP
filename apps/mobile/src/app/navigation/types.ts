export type AuthStackParamList = {
  login: undefined;
  register: undefined;
};

export type BottomTabStackParamList = {
  homeMain: undefined;
  friends: undefined;
  history: undefined;
  profileMain: undefined;
};

export type ProfileStackParamList = {
  profile: undefined;
  editProfile: undefined;
};

export type HomeStackParamList = {
  home: undefined;
  shake:
    | undefined
    | {
        playerName?: string;
        slotIndex?: string;
      };
  addPlayer: { slotIndex: string };
};

type RootStackParamList = AuthStackParamList &
  BottomTabStackParamList &
  ProfileStackParamList &
  HomeStackParamList;
declare global {
  namespace ReactNavigation {
    interface RootParamList extends RootStackParamList {}
  }
}
