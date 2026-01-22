import { VIEW_CONTAINER_FAILURE, VIEW_CONTAINER_REQUEST, VIEW_CONTAINER_RESET_SELECTED_BOOKING, VIEW_CONTAINER_SELECT_BOOKING, VIEW_CONTAINER_SUCCESS } from "../ActionTypes";
const initialState = {
  error: null,
  loading: false,
  viewBookingData: [],
  statusWiseCount:[],
  selectedBookingdata: null,
};
function ViewContainerReducer(state = initialState, action) {
  switch (action.type) {
    case VIEW_CONTAINER_REQUEST:
      return {
        ...state,
        error: null,
        loading: true,
      };
    case VIEW_CONTAINER_SELECT_BOOKING:
      return {
        ...state,
        selectedBookingdata: action.payload,
      };
    case VIEW_CONTAINER_RESET_SELECTED_BOOKING:
      return {
        ...state,
        selectedBookingdata: null,
        viewBookingData: [],
      };
    case VIEW_CONTAINER_SUCCESS:
      return {
        ...state,
        error: null,
        loading: false,
        viewBookingData: action.payload.container,
        statusWiseCount: action.payload.statuswise_count
      };
    case VIEW_CONTAINER_FAILURE:
      return {
        ...state,
        error: action.error,
        loading: false,
      };

    default:
      return state;
  }
}
export default ViewContainerReducer;
