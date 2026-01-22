import { httpInstance } from "../Configs/App.config";

export function ViewContainerService(request) {
  return httpInstance.get("View_container", { params: request });
}
