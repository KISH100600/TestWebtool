import { httpInstance } from "../Configs/App.config";

export function LoginService({ values, rememberMe }) {
  const basicAuth = "Basic " + btoa(values.username + ":" + values.password);
  return httpInstance.post(
    "users/login",
    {},
    {
      headers: { Authorization: basicAuth, saasId: values.saas_id },
      params: { rememberMe },
    }
  );
}
export function LoginDSRService(values) {
  return httpInstance.post(
    "users/login",
    {},
    {
      headers: { Authorization: values.token },
      params: { rememberMe: false }
    }
  );
}
