import Text from "../../shared/components/text";
import { StyleSheet, View } from "react-native";
import { spacing } from "../../shared/theme/token";
import Button from "../../shared/components/button";
import { useNavigation } from "@react-navigation/native";
import ScreenLayout from "../../shared/components/screen-layout";

function Home() {
  const navigation = useNavigation();

  return (
    <ScreenLayout>
      <Text>Bienvenido</Text>

      <View style={style.container_buttons}>
        <Button onPress={() => navigation.navigate("login")}>Ingresar</Button>
        <Button onPress={() => navigation.navigate("register")}>
          Registrarse
        </Button>
      </View>
    </ScreenLayout>
  );
}

const style = StyleSheet.create({
  container_buttons: {
    flexDirection: "row",
    gap: spacing.sm,
  },
});

export default Home;
