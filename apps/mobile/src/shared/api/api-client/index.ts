import ky, {
  HTTPError,
  // NormalizedOptions
} from "ky";
import { Platform } from "react-native";
import { getToken } from "../token-manager";

const PREFIX_URL =
  Platform.OS === "android" ? "http://10.0.2.2:3000" : "http://localhost:3000";

export const apiClient = ky.create({
  prefixUrl: PREFIX_URL,
  retry: 0,
  hooks: {
    beforeError: [getErrorMessage],
    beforeRequest: [sendToken],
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

async function sendToken(
  request: Request,
  // options: NormalizedOptions,
): Promise<void> {
  const token = await getToken();
  if (!token) return;
  request.headers.set("Authorization", "Bearer " + token);
}
