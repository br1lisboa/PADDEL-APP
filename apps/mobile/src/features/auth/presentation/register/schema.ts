import z from "zod";
import {
  MIN_NAME_LENGTH,
  MIN_PASSWORD_LENGTH,
  VALIDATION_MESSAGES,
} from "../../../../shared/constants/validation-messages";

export const schema = z
  .object({
    email: z.email({ error: VALIDATION_MESSAGES.INVALID_EMAIL }),
    name: z
      .string({ error: VALIDATION_MESSAGES.REQUIRED })
      .min(MIN_NAME_LENGTH, VALIDATION_MESSAGES.minLength(MIN_NAME_LENGTH)),
    password: z
      .string({ error: VALIDATION_MESSAGES.REQUIRED })
      .min(
        MIN_PASSWORD_LENGTH,
        VALIDATION_MESSAGES.minLength(MIN_PASSWORD_LENGTH),
      ),
    confirmPassword: z.string({ error: VALIDATION_MESSAGES.REQUIRED }),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: VALIDATION_MESSAGES.PASSWORD_DONT_MATCH,
    path: ["confirmPassword"],
  });

export type RegisterForm = z.infer<typeof schema>;
