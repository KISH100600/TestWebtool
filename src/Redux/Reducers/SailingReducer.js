import {
  SAILING_REQUEST,
  SAILING_SUCCESS,
  SAILING_FAILURE,
  ORIGIN_PORT_RESPONSE,
  ORIGIN_PORT_REQUEST,
  DESTINATION_PORT_REQUEST,
  DESTINATION_PORT_RESPONSE,
} from "../ActionTypes";
const initialState = {
  error: null,
  loading: false,
  sailingScheduleList: [],
  originPortList: [],
  destinationPortList: [],
  selectedOriginPort: null,
  selectedDestinationPort: null,
  portLoading: false,
};
function sailingReducer(state = initialState, action) {
  switch (action.type) {
    case SAILING_REQUEST:
      return {
        ...state,
        error: null,
        sailingScheduleList: [],
        loading: true,
      };
    case SAILING_SUCCESS:
      return {
        ...state,
        error: null,
        sailingScheduleList: action.payload,
        loading: false,
      };
    case SAILING_FAILURE:
      return {
        ...state,
        error: action.error,
        sailingScheduleList: [],
        originPortList: [],
        destinationPortList: [],
        selectedOriginPort: null,
        selectedDestinationPort: null,
        portLoading: false,
        loading: false,
      };
    case ORIGIN_PORT_REQUEST:
      return {
        ...state,
        portLoading: true,
        originPortList: [],
      };
    case ORIGIN_PORT_RESPONSE:
      return {
        ...state,
        originPortList: action.payload,
        portLoading: false,
      };
    case DESTINATION_PORT_REQUEST:
      return {
        ...state,
        portLoading: true,
        destinationPortList: [],
      };
    case DESTINATION_PORT_RESPONSE:
      return {
        ...state,
        destinationPortList: action.payload,
        portLoading: false,
      };

    default:
      return state;
  }
}
export default sailingReducer;
