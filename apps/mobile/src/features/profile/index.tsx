import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { ProfileStackParamList } from "../../app/navigation/types";
import Profile from "./presentation/profile";
import EditProfile from "./presentation/edit-profile";

const Stack = createNativeStackNavigator<ProfileStackParamList>();

const ProfileNavigator = () => {
  return (
    <Stack.Navigator>
      <Stack.Screen
        name="profile"
        component={Profile}
        options={{ headerShown: false }}
      />
      <Stack.Screen name="editProfile" component={EditProfile} />
    </Stack.Navigator>
  );
};

export default ProfileNavigator;
