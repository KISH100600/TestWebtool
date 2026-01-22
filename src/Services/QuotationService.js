import { httpInstance } from "../Configs/App.config";

export function QuotationService(payload) {
  return httpInstance.get(`/quotation/getQuotationList?duration=${payload}`);
}
