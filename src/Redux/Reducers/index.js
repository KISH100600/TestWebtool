import { combineReducers } from "redux";
import shipmentCountReducer from "./ShipmentCountReducer";
import inboxCountReducer from "./InboxCountReducer";
import sailingReducer from "./SailingReducer";
import TodoReducer from "./TodoReducer";
import bookingReducer from "./BookingReducer";
import portReducer from "./PortReducer";
import userVerifyReducer from "./UserVerifyReducer";
import openSailingReducer from "./OpenSailingReducer";
import MapReducer from "./MapReducer";
import ViewBookingReducer from "./ViewBookingReducer";
import UploadDocumentReducer from "./UploadDocumentReducer";
import CancelBookingReducer from "./CancelBookingReducer";
import QuotationReducer from "./QuotationReducer";
import ProfileReducer from "./ProfileReducer";
import UpdatePasswordReducer from "./UpdatePasswordReducer";
import DsrReportReducer from "./DsrReportReducer";
import saveDsrReducer from "./SaveDstReducer";
import DsrDownloadReducer from "./DsrDownloadReducer";
import DsrScheduleReducer from "./DsrScheduleReducer";
import allportReducer from "./AllPortReducer";
import FindNewRateReducer from "./FindNewRateReducer";
import NotificationReducer from "./NotificationReducer";
import PickupReducer from "./PickupReducer";
import DeliveryReducer from "./DeleiveryReducer";
import ContainerPackReducer from "./ContainerPackReducer";
import InvoiceCashReducer from "./InvoiceCashReducer";
import LoginReducer from "./LoginReducer";
import ForgotPswdReducer from "./ForgotPswdReducer";
import QuotationDownloadReducer from "./QuotationDownloadReducer";
import QuickBookingReducer from "./QuickBookingReducer";
import InvoiceReportReducer from "./InvoiceReportReducer";
import InvoiceDownloadReducer from "./InvoiceDownloadReducer";
import GlobalReducer from "./GlobalReducers";
import WMSReducer from "./WMSReducer";
import TrackingReducer from "./TrackingReducer";
import ThemeReducer from "./ThemeReducer";
import POMSReducer from "./NewPOMSReducer";
// import agentexistReducer from "./AgentExistReducer";
import agentContainerReducer from "./AgentContainerReducer";
import ViewContainerReducer from "./ViewContainerReducer";

const appReducer = combineReducers({
  ShipmentCount: shipmentCountReducer,
  InboxCount: inboxCountReducer,
  SailingSchedule: sailingReducer,
  Todo: TodoReducer,
  Booking: bookingReducer,
  Port: portReducer,
  UserVerify: userVerifyReducer,
  OpenSailing: openSailingReducer,
  Map: MapReducer,
  ViewBooking: ViewBookingReducer,
  UploadDocument: UploadDocumentReducer,
  CancelBooking: CancelBookingReducer,
  QuotationList: QuotationReducer,
  QuotationDownload: QuotationDownloadReducer,
  QuickBooking: QuickBookingReducer,
  ProfileData: ProfileReducer,
  UpdatePassword: UpdatePasswordReducer,
  DsrReport: DsrReportReducer,
  SaveDsr: saveDsrReducer,
  DsrDownload: DsrDownloadReducer,
  DsrSchedule: DsrScheduleReducer,
  allPort: allportReducer,
  findRate: FindNewRateReducer,
  Notification: NotificationReducer,
  Pickup: PickupReducer,
  Delivery: DeliveryReducer,
  ContainerPack: ContainerPackReducer,
  InvoiceC: InvoiceCashReducer,
  Login: LoginReducer,
  forgot: ForgotPswdReducer,
  invoiceReport: InvoiceReportReducer,
  invoicedownload: InvoiceDownloadReducer,
  Global: GlobalReducer,
  WMS: WMSReducer,
  TrackingReducer: TrackingReducer,
  Theme: ThemeReducer,
  POMS: POMSReducer,
  // AgentExist: agentexistReducer,
  AgentContainerList: agentContainerReducer,
  ViewContainer: ViewContainerReducer,
});
const rootReducer = (state, action) => {
  if (action.type === "LOGOUT_REQUEST") {
    state = undefined; // 🔥 clears the entire redux store
  }
  return appReducer(state, action);
};

export default rootReducer;
