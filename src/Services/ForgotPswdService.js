import { httpInstance } from "../Configs/App.config";

export function ForgotPswdService(payload) {
  return httpInstance.post(
    "users/forgotPassword",
    {},
    {
      // headers: { saasId: payload.saasId },
      params: { userId: payload.email_phoneno },
    }
  );
}
