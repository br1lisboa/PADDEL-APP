import { useMutation } from "@tanstack/react-query";
import { register } from "../infrastructure/auth.service";

export const useRegister = () => {
  return useMutation({
    mutationFn: register,
  });
};
