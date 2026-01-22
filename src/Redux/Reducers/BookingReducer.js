import {
  BOOKING_REQUEST,
  BOOKING_SUCCESS,
  BOOKING_FAILURE,
  BOOKING_FILTER_SUCCESS,
  BOOKING_RESET,
  DOCUMENT_TYPE_SUCCESS,
} from "../ActionTypes";
const initialState = {
  error: null,
  loading: false,
  bookingStatus: {
    all: "0",
    booked: "0",
    arrived: "0",
    delivered: "0",
  },
  bookingData: [],
  bookingFilteredData: [],
  bookingHeaders: [
    { label: "Shipment ID", key: "shipment", status: true },
    { label: "Order No", key: "orderNo", status: false },
    { label: "Trade", key: "trade", status: false },
    { label: "HBL No", key: "hblNumber", status: true },
    { label: "Service", key: "serviceType", status: true },
    { label: "Mode", key: "mode", status: true },
    {
      label: "Origin",
      key: "origin",
      status: true,
      country: true,
      countryCodeKey: "originCountryCode",
    },
    {
      label: "Destination",
      key: "destination",
      status: true,
      country: true,
      countryCodeKey: "destinationCountryCode",
    },
    {
      label: "ETD/ATD",
      key: "estimatedDeparture",
      status: true,
      dateDifference: true,
      compareDateField: "actualDeparture",
      primaryLabel: "Departing",
      secondaryLabel: "Departed",
      departure: true,
    },
    {
      label: "ETA/ATA",
      key: "estimatedArrival",
      status: true,
      dateDifference: true,
      compareDateField: "actualArrival",
      arrival: true,
    },
    { label: "Status", key: "status", status: true, batch: true },
    { label: "Action", key: "action", status: true },
  ],
  documentTypes: [],
};
function bookingReducer(state = initialState, action) {
  switch (action.type) {
    case BOOKING_REQUEST:
      return {
        ...state,
        error: null,
        loading: true,
      };
    case BOOKING_SUCCESS:
      return {
        ...state,
        error: null,
        loading: false,
        bookingStatus: action.payload.statusWiseCount,
        bookingData: action.payload.shipment,
        bookingFilteredData: action.payload.shipment,
      };
    case BOOKING_FILTER_SUCCESS:
      return {
        ...state,
        bookingFilteredData: action.payload,
      };
    case BOOKING_FAILURE:
      return {
        ...state,
        error: action.error,
        loading: false,
      };
    case BOOKING_RESET:
      return {
        ...state,
        bookingStatus: {
          all: "0",
          booked: "0",
          arrived: "0",
          delivered: "0",
        },
        bookingData: [],
        bookingFilteredData: [],
      };
    case DOCUMENT_TYPE_SUCCESS:
      return {
        ...state,
        documentTypes: action.payload,
      };
    case "CHANGE_BOOKING_HEADER":
      return {
        ...state,
        bookingHeaders: action.payload,
      };
    default:
      return state;
  }
}
export default bookingReducer;
