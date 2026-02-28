import { useMutation } from "@tanstack/react-query";
import { login } from "../infrastructure/auth.service";

export const useLogin = () => {
  return useMutation({
    mutationFn: login,
  });
};
