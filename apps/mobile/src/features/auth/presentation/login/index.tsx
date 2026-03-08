import Text from "../../../../shared/components/text";
import Button from "../../../../shared/components/button";
import ScreenLayout from "../../../../shared/components/screen-layout";
import TextInput from "../../../../shared/components/form/text-input";
import {
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  View,
} from "react-native";
import { spacing } from "../../../../shared/theme/token";
import Divider from "../../../../shared/components/divider";
import { Header } from "../../../../shared/components/header";
import { useNavigation } from "@react-navigation/native";

import { useFormLogin } from "./useFormLogin";
import { Snackbar } from "react-native-paper";

const isIos = Platform.OS === "ios";

function Login() {
  const { navigate } = useNavigation();

  const { control, isPending, onSubmit, reset, errorMessage } = useFormLogin();

  return (
    <>
      <ScreenLayout customStyle={style.container} variant="scrollable">
        <Header
          logo="P"
          title="PadelMatch"
          subTitle="Arma tu partido perfecto"
        />

        <View style={style.formContainer}>
          <TextInput
            control={control}
            name="email"
            placeholder="tu@email.com"
            label="Email"
          />

          <TextInput
            control={control}
            name="password"
            placeholder="••••••••"
            secureTextEntry
            label="Contraseña"
          />

          <Button mode="text" disabled>
            ¿Olvidaste tu contraseña?
          </Button>

          <Button onPress={onSubmit} disabled={isPending}>
            Iniciar Sesión
          </Button>

          <Divider />

          <Button disabled>Continuar con Google</Button>
        </View>

        <View style={style.footer}>
          <Text>¿No tienes cuenta?</Text>
          <Button mode="text" onPress={() => navigate("register")}>
            Regístrate
          </Button>
        </View>
      </ScreenLayout>

      <Snackbar visible={!!errorMessage} onDismiss={() => reset()}>
        {errorMessage}
      </Snackbar>
    </>
  );
}

const style = StyleSheet.create({
  container: {
    justifyContent: "space-around",
  },

  formContainer: {
    gap: spacing.md,
  },

  footer: {
    flexDirection: "row",
    gap: spacing.xs,
    alignItems: "center",
    justifyContent: "center",
  },
});

export default Login;
