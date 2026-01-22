import { httpInstance } from "../Configs/App.config";


export function GRNService(payload) {
  return httpInstance.get("wms/getGRNSummary", { params: payload });
}
export function GDNService(payload) {
  return httpInstance.get("wms/getGDNSummary", { params: payload });
}
export function StockService(payload) {
  return httpInstance.get("wms/getStockSummary", { params: payload });
}

export function StockAgingService(payload) {
  return httpInstance.get("wms/getStockAgingSummary", { params: payload });
}

export function StockMovementService(payload) {
  return httpInstance.get("wms/getStockMovementSummary", { params: payload });
}

export function StockLedgerService(payload) {
  return httpInstance.get("wms/getStockLedgerSummary", { params: payload });
}
