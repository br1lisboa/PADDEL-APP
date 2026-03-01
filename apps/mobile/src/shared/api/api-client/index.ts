import ky, { HTTPError } from "ky";
import { Platform } from "react-native";

const PREFIX_URL =
  Platform.OS === "android" ? "http://10.0.2.2:3000" : "http://localhost:3000";

export const apiClient = ky.create({
  prefixUrl: PREFIX_URL,
  retry: 0,
  hooks: {
    beforeError: [getErrorMessage],
  },
});

async function getErrorMessage(error: HTTPError): Promise<HTTPError> {
  try {
    const body: HTTPError = await error.response.json();
    error.message = body.message;
    return error;
  } catch (e) {
    return error;
  }
}
