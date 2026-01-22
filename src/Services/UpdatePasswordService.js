import { httpInstance } from "../Configs/App.config";

export function UpdatePasswordService({ payload }) {
  return httpInstance.post("users/changePassword", payload);
}
