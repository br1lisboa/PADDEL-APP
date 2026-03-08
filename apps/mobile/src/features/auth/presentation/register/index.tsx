import ScreenLayout from "../../../../shared/components/screen-layout";
import { Header } from "../../../../shared/components/header";
import { StyleSheet, View } from "react-native";
import TextInput from "../../../../shared/components/form/text-input";
import Button from "../../../../shared/components/button";
import Divider from "../../../../shared/components/divider";
import Text from "../../../../shared/components/text";
import { useNavigation } from "@react-navigation/native";
import { spacing } from "../../../../shared/theme/token";
import { useFormRegister } from "./useFormRegister";
import { Snackbar } from "react-native-paper";

function Register() {
  const { navigate } = useNavigation();

  const { control, isPending, onSubmit, errorMessage, reset } =
    useFormRegister();

  return (
    <>
      <ScreenLayout customStyle={style.container} variant="scrollable">
        <Header
          customStyles={style.header}
          title="Crear cuenta"
          subTitle="Únete a la comunidad de pádel"
          logo="C"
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
            name="name"
            placeholder="Nombre"
            label="Nombre"
          />

          <TextInput
            control={control}
            name="password"
            placeholder="••••••••"
            label="Contraseña"
            secureTextEntry
          />

          <TextInput
            control={control}
            name="confirmPassword"
            placeholder="••••••••"
            label="Confirmar contraseña"
            secureTextEntry
          />

          <Button onPress={onSubmit} disabled={isPending}>
            Crear cuenta
          </Button>

          <Divider />

          <Button disabled>Continuar con Google</Button>
        </View>

        <View style={style.footer}>
          <Text>¿Ya tienes cuenta?</Text>
          <Button mode="text" onPress={() => navigate("login")}>
            Inicia sesión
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
  header: {
    alignItems: "flex-start",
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

export default Register;
