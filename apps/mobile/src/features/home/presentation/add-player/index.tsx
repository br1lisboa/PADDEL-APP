import { StyleSheet, View } from "react-native";
import Text from "../../../../shared/components/text";
import ScreenTitle from "../../../../shared/components/screen-title";
import { spacing } from "../../../../shared/theme/token";
import TextInput from "../../../../shared/components/form/text-input";
import { useForm } from "react-hook-form";
import Button from "../../../../shared/components/button";
import z from "zod";
import { VALIDATION_MESSAGES } from "../../../../shared/constants/validation-messages";
import { zodResolver } from "@hookform/resolvers/zod";
import { RouteProp, useNavigation, useRoute } from "@react-navigation/native";
import { HomeStackParamList } from "../../../../app/navigation/types";

const schema = z.object({
  playerName: z.string({ error: VALIDATION_MESSAGES.REQUIRED }),
});

type FormData = z.infer<typeof schema>;

type UseFormAddPlayer = { onSuccess: (data: FormData) => void };
function useFormAddPlayer(props: UseFormAddPlayer) {
  const { control, handleSubmit } = useForm({
    resolver: zodResolver(schema),
  });

  function onSubmit(data: FormData) {
    props.onSuccess(data);
  }

  return {
    control,
    onSubmit: handleSubmit(onSubmit),
  };
}

const AddPlayer = () => {
  const { navigate } = useNavigation();
  const { params } = useRoute<RouteProp<HomeStackParamList, "addPlayer">>();

  const { control, onSubmit } = useFormAddPlayer({
    onSuccess: ({ playerName }) => {
      navigate("shake", { playerName, slotIndex: params.slotIndex });
    },
  });

  return (
    <View style={styles.container}>
      <ScreenTitle title="Agregar jugador" />
      <TextInput control={control} name="playerName" />
      <View style={styles.footer}>
        <Button mode="text" onPress={onSubmit}>
          Agregar
        </Button>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: spacing.md,
    gap: spacing.md,
  },

  footer: {
    alignSelf: "flex-end",
  },
});

export default AddPlayer;
