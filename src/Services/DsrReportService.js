import { httpInstance } from "../Configs/App.config";

export function DsrReportService({ payload }) {
  return httpInstance.get("dsr/getDsrList", { params: payload });
}
