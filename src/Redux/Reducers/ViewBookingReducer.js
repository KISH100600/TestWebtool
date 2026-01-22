import {
  AGENT_DOCUMENT_UPLOAD_REQUEST,
  VIEW_BOOKING_FAILURE,
  VIEW_BOOKING_REQUEST,
  VIEW_BOOKING_RESET_BOOKING,
  VIEW_BOOKING_SELECT_BOOKING,
  VIEW_BOOKING_SUCCESS,
} from "../ActionTypes";
const initialState = {
  error: null,
  loading: false,
  // viewBookingData: {},
  // shipmentSummary: {},
  // destinationMilestones: [],
  // freightMilestones: [],
  // originMilestones: [],
  selectedBookingdata: null,
  // milestones: [],
  // documents: [],
  selectedShipmentDetails: [],
};
function TodoReducer(state = initialState, action) {
  switch (action.type) {
    case VIEW_BOOKING_REQUEST:
    case AGENT_DOCUMENT_UPLOAD_REQUEST:
      return {
        ...state,
        error: null,
        loading: true,
      };
    case VIEW_BOOKING_SELECT_BOOKING:
      return {
        ...state,
        ...(action.payload && { selectedBookingdata: action.payload }),
        loading: true,
      };
    case VIEW_BOOKING_SUCCESS:
      return {
        ...state,
        error: null,
        // milestones: action.payload["milestones"],
        // destinationMilestones: action.payload["destinationMilestones"],
        // originMilestones: action.payload["originMilestones"],
        // freightMilestones: action.payload["freightMilestones"],
        // shipmentSummary: action.payload["shipmentSummary"],
        // documents: action.payload["documents"],
        selectedShipmentDetails: [action.payload],
        loading: false,
      };
    case VIEW_BOOKING_RESET_BOOKING:
      return {
        ...state,
        // error: null,
        // milestones: [],
        // destinationMilestones: [],
        // originMilestones: [],
        // freightMilestones: [],
        // shipmentSummary: [],
        // documents: [],
        selectedBookingdata: null,
        selectedShipmentDetails: [],
        loading: false,
      };
    case VIEW_BOOKING_FAILURE:
      return {
        ...state,
        error: action.error,
        loading: false,
      };

    default:
      return state;
  }
}
export default TodoReducer;
