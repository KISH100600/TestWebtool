import { httpInstance } from "../Configs/App.config";

export function POMSService(payload) {
  return httpInstance.get("/poms/getPOMSList", {
    params: payload,
  });
}

export function POMSViewBookingService(payload) {
  return httpInstance.get("/poms/getShipmentDetails", {
    params: { orderNo: payload["name"] },
  });
}
