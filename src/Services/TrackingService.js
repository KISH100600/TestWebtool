import { httpInstance } from "../Configs/App.config";

export function ViewTrackingService(shipmentId, type, saasId) {
  return httpInstance.get("general/getBookingDetails", {
    params: {
      searchValue: shipmentId,
      type: type,
    },
  });
}
