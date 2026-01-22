import axios from "axios";
import { environment } from "../Environment/Environment";
import Cookies from "js-cookie";
import { httpInstance } from "../Configs/App.config";

const baseURL = environment.serverURL;

export function ContainerService({ payload }) {
  return httpInstance.post("container_list", payload);

  // const authToken = Cookies.get("jwtToken");

  // return axios({
  //   method: "POST",
  //   url: baseURL + "booking_list",
  //   headers: {
  //     auth_token: authToken,
  //   },
  //   data: payload,
  // });
}
