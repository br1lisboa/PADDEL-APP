export type UserResponseModel = {
  id: string;
  email: string;
  name: string;
  avatarUrl: string | null;
  createdAt: string;
};

export type LoginResponseModel = {
  accessToken: string;
  user: UserResponseModel;
};

export type RegisterResponseModel = UserResponseModel;

export type LoginRequestModel = {
  email: string;
  password: string;
};

export type RegisterRequestModel = {
  email: string;
  name: string;
  password: string;
};
