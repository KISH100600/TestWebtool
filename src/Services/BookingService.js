import axios from "axios";
import { environment } from "../Environment/Environment";
import Cookies from "js-cookie";
import { httpInstance } from "../Configs/App.config";

const baseURL = environment.serverURL;

export function BookingService({ payload }) {
  return httpInstance.get("bookings/getBookingList", { params: payload });
}
export function AgentBookingService({ payload }) {
  return httpInstance.get("bookings/getAgentBookingList", { params: payload });
}

export function DocumentTypesService() {
  return httpInstance.get("bookings/getDocumentTypeList");
}

export function DocumentUploadService(payload) {
  return httpInstance.post("attachments/upload", payload);
}

export function DocumentDeleteService(payload) {
  return httpInstance.post(
    `attachments/deleteAttachment?attachementId=${payload}`
  );
}

export function MilestoneUpdateService(payload) {
  return httpInstance.post("shipment/updateMilestone", payload);
}
