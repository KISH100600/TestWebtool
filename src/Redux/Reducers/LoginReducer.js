import {
  LOGIN_REQUEST,
  LOGIN_SUCCESS,
  LOGIN_FAILURE,
  LOGOUT_REQUEST,
  INITIAL_REQUEST,
} from "../ActionTypes";
const initialState = {
  error: null,
  loginLoading: false,
  loginUserData: {},
  userLogedIn: false,
  accessToken: "",
  saasId: "",
  dsrAuth: false,
};
function LoginReducer(state = initialState, action) {
  switch (action.type) {
    case LOGIN_REQUEST:
      return {
        ...state,
        error: null,
        loginLoading: true,
        dsrAuth: false,
      };
    case LOGIN_SUCCESS:
      return {
        ...state,
        error: null,
        loginLoading: false,
        accessToken: action.payload.token,
        saasId: action.payload.saasId,
        dsrAuth: action.payload.dsrAuth,
        userLogedIn: true,
        loginUserData: action.payload,
      };
    case LOGIN_FAILURE:
      return {
        ...state,
        error: action.error,
        userLogedIn: false,
        loginLoading: false,
      };
    case INITIAL_REQUEST:
      return {
        ...state,
        loginLoading: false,
      };

    default:
      return state;
  }
}
export default LoginReducer;
