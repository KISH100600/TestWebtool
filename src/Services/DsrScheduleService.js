import { httpInstance } from "../Configs/App.config";

export function DsrScheduleService({ payload }) {
  return httpInstance.post("dsr/saveDSRColumns", payload);
}
export function DsrStartScheduleService({ payload }) {
  return httpInstance.post("dsr/storeDSRScheduler", payload);
}

export function DeleteDsrScheduleService() {
  try {
    return httpInstance.post("dsr/deleteDSRScheduler", {});
  } catch (error) {
    console.log(error);
  }
}
