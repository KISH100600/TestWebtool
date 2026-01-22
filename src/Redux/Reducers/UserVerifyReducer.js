import {
  USER_VERIFY_REQUEST,
  USER_VERIFY_SUCCESS,
  USER_VERIFY_FAILURE,
  LOGOUT_REQUEST,
} from "../ActionTypes";
const initialState = {
  error: null,
  verificationLoading: false,
  userData: {},
  userVerified: false,
  verificationToken: "",
  userName: "",
};
function userVerifyReducer(state = initialState, action) {
  switch (action.type) {
    case USER_VERIFY_REQUEST:
      return {
        ...state,
        error: null,
        verificationLoading: true,
      };
    case USER_VERIFY_SUCCESS:
      return {
        ...state,
        error: null,
        verificationLoading: false,
        userData: action.payload,
        verificationToken: action.payload.token,
        userName: action.payload.userName,
        userVerified: true,
      };
    case USER_VERIFY_FAILURE:
      return {
        ...state,
        error: action.error,
        verificationLoading: false,
      };
    case LOGOUT_REQUEST:

      return {
        state: initialState,
      };

    default:
      return state;
  }
}
export default userVerifyReducer;
