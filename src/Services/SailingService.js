import { httpInstance } from "../Configs/App.config";

export function SailingService(request) {
  return httpInstance.get("sailingSchedule/getScheduleList", {
    params: request,
  });
}
export function PortListService(request) {
  return httpInstance.get("sailingSchedule/getPortList", {
    params: { portName: request },
  });
}
