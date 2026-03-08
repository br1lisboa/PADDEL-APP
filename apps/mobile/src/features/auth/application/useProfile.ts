import { useQuery } from "@tanstack/react-query";
import { getProfile } from "../infrastructure/auth.service";

export const useProfile = () => {
  return useQuery({
    queryKey: ["USER_PROFILE"],
    queryFn: getProfile,
  });
};
