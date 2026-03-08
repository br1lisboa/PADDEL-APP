import { useAuth } from "../../../app/providers/auth-provider";

export const useRequiredUser = () => {
  const { user } = useAuth();

  if (!user) throw new Error("No existe el user");

  return {
    user,
  };
};
