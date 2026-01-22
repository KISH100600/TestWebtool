import axios from "axios";
import { environment } from "../Environment/Environment";

const BaseUrl = environment.serverURL + "/api/";

export const httpInstance = axios.create({ baseURL: BaseUrl });

export const setAuthToken = (token, saasid) => {
  if (!httpInstance.defaults.headers["auth-token"])
    httpInstance.defaults.headers["auth-token"] = token;
  httpInstance.defaults.headers["saasid"] = saasid;
};

export const removeAuthToken = () => {
  delete httpInstance.defaults.headers["auth-token"];
  delete httpInstance.defaults.headers["saasid"];
};
export const isAdmin = (userData) => {
  const { customerRole } = userData;
  return customerRole == "ADMIN";
};
export const isAgent = (userData) => {
  const { customerRole } = userData;
  return customerRole == "AGENT" || customerRole == "ADMIN";
};
export const hidableEventCodes = ["202"];

export const disableUpdateEventCodes = [
  "104",
  "105",
  "108",
  "201",
  "203",
  "301",
  "302",
  "307",
];
