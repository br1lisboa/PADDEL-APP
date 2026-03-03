import { useRegister } from "../../application/useRegister";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { RegisterForm, schema } from "./schema";

export const useFormRegister = () => {
  const { mutate, isPending, error, reset } = useRegister();

  const { control, handleSubmit } = useForm<RegisterForm>({
    resolver: zodResolver(schema),
  });

  function onSubmit(data: RegisterForm) {
    const { confirmPassword, ...dataToSend } = data;

    mutate(dataToSend);
  }
  return {
    onSubmit: handleSubmit(onSubmit),
    isPending,
    control,
    reset,
    errorMessage: error?.message,
  };
};
