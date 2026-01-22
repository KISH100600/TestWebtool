import { httpInstance } from "../Configs/App.config";

export function SaveDsrService(payload) {
  return httpInstance.post("dsr/storeDsrColumns", payload);
}
