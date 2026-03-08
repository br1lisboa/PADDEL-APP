import { apiClient } from "../../../shared/api/api-client";
import { UserEntity } from "../domain/user.entity";
import { toDomain } from "./auth.mapper";
import {
  LoginRequestModel,
  LoginResponseModel,
  RegisterRequestModel,
  RegisterResponseModel,
  UserResponseModel,
} from "./auth.model";

export const login = async (
  data: LoginRequestModel,
): Promise<{ accessToken: string; user: UserEntity }> => {
  const userLoged = await apiClient
    .post("auth/login", { json: data })
    .json<LoginResponseModel>();

  return {
    accessToken: userLoged.accessToken,
    user: toDomain(userLoged.user),
  };
};

export const register = async (
  data: RegisterRequestModel,
): Promise<UserEntity> => {
  const userRegistered = await apiClient
    .post("auth/register", { json: data })
    .json<RegisterResponseModel>();

  return toDomain(userRegistered);
};

export const getProfile = async (): Promise<UserEntity> => {
  const user = await apiClient.get("users/me").json<UserResponseModel>();
  return toDomain(user);
};
