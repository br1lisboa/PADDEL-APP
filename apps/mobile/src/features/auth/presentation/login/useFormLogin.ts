import { useLogin } from "../../application/useLogin";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useAuth } from "../../../../app/providers/auth-provider";
import { LoginFormData, schema } from "./schema";

export const useFormLogin = () => {
  const { signIn } = useAuth();
  const { mutate, error, isPending, reset } = useLogin();

  const { control, handleSubmit } = useForm<LoginFormData>({
    resolver: zodResolver(schema),
  });

  function onSubmit(data: LoginFormData) {
    mutate(data, {
      onSuccess: async ({ accessToken, user }) => {
        await signIn({ token: accessToken, userData: user });
      },
    });
  }

  return {
    onSubmit: handleSubmit(onSubmit),
    control,
    isPending,
    reset,
    errorMessage: error?.message,
  };
};
