import { AGENT_CONTAINER_FAILURE, AGENT_CONTAINER_FILTER_SUCCESS, AGENT_CONTAINER_REQUEST, AGENT_CONTAINER_SUCCESS } from "../ActionTypes";

const initialState = {
  error: null,
  loading: false,
  booking: {},
  bookingStatus: {
    Export: "0",
    Import: "0",
  },
  bookingData: [],
  bookingFilteredData: [],
  bookingHeaders: [
    { label: "Container", key: "container", status: true },
    
    {
      label: "Origin",
      key: "origin",
      status: true,
      country: true,
      countryCodeKey: "origin_countrycode",
    },
    {
      label: "Destination",
      key: "destination",
      status: true,
      country: true,
      countryCodeKey: "destination_countrycode",
    },
    { label: "Loading Date", key: "loading_date", status: true },
    { label: "Departure", key: "departure", status: true },
    { label: "Arrival", key: "Arrival", status: true },
    { label: "Unloading Date", key: "unloading_date", status: true },
    { label: "Status", key: "status", status: true, batch: true },
    { label: "Action", key: "action", status: true },
  ],
};
function containerReducer(state = initialState, action) {
  
  switch (action.type) {
    case AGENT_CONTAINER_REQUEST:
      return {
        ...state,
        error: null,
        loading: true,
      };
    case AGENT_CONTAINER_SUCCESS:
      return {
        ...state,
        error: null,
        loading: false,
        booking: action.payload,
        bookingStatus: action.payload.statuswise_count[0],
        bookingData: action.payload.data,
        bookingFilteredData: action.payload.data,
      };
    case AGENT_CONTAINER_FILTER_SUCCESS:
      return {
        ...state,
        bookingFilteredData: action.payload,
      };
    case AGENT_CONTAINER_FAILURE:
      return {
        ...state,
        error: action.error,
        loading: false,
      };
    default:
      return state;
  }
}
export default containerReducer;
