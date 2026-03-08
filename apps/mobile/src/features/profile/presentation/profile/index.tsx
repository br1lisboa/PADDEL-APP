import { StyleSheet, View } from "react-native";
import ScreenLayout from "../../../../shared/components/screen-layout";
import Text from "../../../../shared/components/text";
import { Header } from "../../../../shared/components/header";
import { colors, spacing } from "../../../../shared/theme/token";
import { useAuth } from "../../../../app/providers/auth-provider";
import Button from "../../../../shared/components/button";
import { formatMemberSince } from "../../../../shared/utils/date.formatter";

const Profile = () => {
  const { user, signOut } = useAuth();

  return (
    <ScreenLayout customStyle={style.container}>
      <View style={style.header}>
        <Header
          title={user?.name ?? ""}
          logo="C"
          customLogoStyles={style.logo}
        />

        <Text>Jugando desde {formatMemberSince(user?.createdAt)}</Text>
      </View>

      <Button onPress={signOut}>Cerrar sesión</Button>
    </ScreenLayout>
  );
};

const style = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: spacing.xxl,
  },

  header: {
    alignItems: "center",
    gap: spacing.sm,
  },
  logo: {
    backgroundColor: colors.primaryLight,
  },
});

export default Profile;
