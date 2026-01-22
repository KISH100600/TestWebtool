import { httpInstance } from "../Configs/App.config";

export function ThemeService() {
  return httpInstance.get("general/getTenantTheme");
}
