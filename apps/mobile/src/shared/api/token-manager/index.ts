import * as SecureStore from "expo-secure-store";

const ACCESS_TOKEN = "access_token";

export const saveToken = async (token: string): Promise<void> => {
  await SecureStore.setItemAsync(ACCESS_TOKEN, token);
};

export const getToken = async (): Promise<string | null> => {
  return await SecureStore.getItemAsync(ACCESS_TOKEN);
};

export const removeToken = async (): Promise<void> => {
  await SecureStore.deleteItemAsync(ACCESS_TOKEN);
};
