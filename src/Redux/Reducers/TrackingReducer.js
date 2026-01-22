import {
  VIEW_TRACKING_REQUEST,
  VIEW_TRACKING_SUCCESS,
  VIEW_TRACKING_FAILURE,
  VIEW_TRACKING_RESET_TRACKING,
} from "../ActionTypes";

const initialState = {
  loading: false,
  error: null,
  trackingDetails: [],
  showPopup: false,
};

function TrackingReducer(state = initialState, action) {
  switch (action.type) {
    case VIEW_TRACKING_REQUEST:
      return { ...state, loading: true, error: null };

    case VIEW_TRACKING_SUCCESS:
      return {
        ...state,
        trackingDetails: action.payload,
        showPopup: true,
        loading: false,
      };

    case VIEW_TRACKING_FAILURE:
      return { ...state, error: action.error, loading: false };

    case VIEW_TRACKING_RESET_TRACKING:
      return {
        ...state,
        showPopup: false,
        trackingDetails: [],
        loading: false,
      };

    default:
      return state;
  }
}

export default TrackingReducer;
