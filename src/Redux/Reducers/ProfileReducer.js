import {
  PROFILE_REQUEST,
  PROFILE_SUCCESS,
  PROFILE_FAILURE,
  LOGIN_SUCCESS,
} from "../ActionTypes";

const initialState = {
  error: null,
  loading: false,
  profileData: {},
};

function ProfileReducer(state = initialState, action) {
  switch (action.type) {
    case PROFILE_REQUEST:
      return {
        ...state,
        error: null,
        loading: true,
      };
    case LOGIN_SUCCESS:
      return {
        ...state,
        error: null,
        loading: false,
        profileData: action.payload,
      };
    case PROFILE_FAILURE:
      return {
        ...state,
        error: action.error,
        loading: false,
      };

    default:
      return state;
  }
}
export default ProfileReducer;
