import { UserEntity } from "../domain/user.entity";
import { UserResponseModel } from "./auth.model";

export const toDomain = (user: UserResponseModel): UserEntity => ({
  id: user.id,
  email: user.email,
  name: user.name,
  avatarUrl: user.avatarUrl,
  createdAt: user.createdAt,
});
