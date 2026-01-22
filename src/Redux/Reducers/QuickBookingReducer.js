import { QUICK_BOOKING_FAILURE, QUICK_BOOKING_REQUEST, QUICK_BOOKING_SUCCESS, QUOTATION_DOWNLOAD_REQUEST } from '../ActionTypes'
const initialState = {
  error: null,
  loading: false,
  Quick: {},
};
function QuickBookingReducer(state = initialState, action) {
  switch (action.type) {
   
    case QUICK_BOOKING_REQUEST:
      return {
        ...state,
        error: null,
        loading: true,
      };
    case QUICK_BOOKING_SUCCESS:
      return {
        ...state,
        error: null,
        loading: false,
        Quick: action.payload,
      };
    case QUICK_BOOKING_FAILURE:
      return {
        ...state,
        error: action.error,
        loading: false,
      };
    
    default:
      return state;
  }
}
export default QuickBookingReducer;