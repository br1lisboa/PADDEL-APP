import z from "zod";
import {
  MIN_PASSWORD_LENGTH,
  VALIDATION_MESSAGES,
} from "../../../../shared/constants/validation-messages";
import { LoginRequestModel } from "../../infrastructure/auth.model";
import { useLogin } from "../../application/useLogin";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

const schema = z.object({
  email: z.email({ error: VALIDATION_MESSAGES.INVALID_EMAIL }),
  password: z
    .string({ error: VALIDATION_MESSAGES.REQUIRED })
    .min(
      MIN_PASSWORD_LENGTH,
      VALIDATION_MESSAGES.minLength(MIN_PASSWORD_LENGTH),
    ),
}) satisfies z.ZodType<LoginRequestModel>;

type LoginFormData = z.infer<typeof schema>;

export const useFormLogin = () => {
  const { mutate, error, isPending, reset } = useLogin();

  const { control, handleSubmit } = useForm<LoginFormData>({
    resolver: zodResolver(schema),
  });

  function onSubmit(data: LoginFormData) {
    mutate(data);
  }

  return {
    onSubmit: handleSubmit(onSubmit),
    control,
    isPending,
    reset,
    errorMessage: error?.message,
  };
};
