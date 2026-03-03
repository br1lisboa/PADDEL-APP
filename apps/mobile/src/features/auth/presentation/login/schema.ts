import z from "zod";
import {
  MIN_PASSWORD_LENGTH,
  VALIDATION_MESSAGES,
} from "../../../../shared/constants/validation-messages";
import { LoginRequestModel } from "../../infrastructure/auth.model";

export const schema = z.object({
  email: z.email({ error: VALIDATION_MESSAGES.INVALID_EMAIL }),
  password: z
    .string({ error: VALIDATION_MESSAGES.REQUIRED })
    .min(
      MIN_PASSWORD_LENGTH,
      VALIDATION_MESSAGES.minLength(MIN_PASSWORD_LENGTH),
    ),
}) satisfies z.ZodType<LoginRequestModel>;

export type LoginFormData = z.infer<typeof schema>;
