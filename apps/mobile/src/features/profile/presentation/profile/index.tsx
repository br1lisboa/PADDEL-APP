import { StyleSheet, View } from "react-native";
import ScreenLayout from "../../../../shared/components/screen-layout";
import Text from "../../../../shared/components/text";
import { Header } from "../../../../shared/components/header";
import {
  colors,
  fontSize,
  fontWeight,
  spacing,
} from "../../../../shared/theme/token";
import { useAuth } from "../../../../app/providers/auth-provider";
import Button from "../../../../shared/components/button";
import { formatMemberSince } from "../../../../shared/utils/date.formatter";
import { Feather, FontAwesome6 } from "@expo/vector-icons";

const ShufleIconSignOut = () => (
  <Feather name="log-out" size={24} color={colors.error} />
);

const ShufleIconEdit = () => (
  <FontAwesome6 name="user" size={24} color="black" />
);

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

      <View
        style={{
          gap: spacing.lg,
          alignItems: "center",
        }}
      >
        <Button icon={ShufleIconEdit} mode="text">
          Editar perfil
        </Button>

        <Button
          onPress={signOut}
          icon={ShufleIconSignOut}
          mode="text"
          textColor={colors.error}
        >
          Cerrar sesión
        </Button>
      </View>
    </ScreenLayout>
  );
};

const style = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: spacing.xxl,
    gap: spacing.xl,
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
