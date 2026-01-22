import * as Types from "../ActionTypes";
export const LoginRequest = (values) => ({
  type: Types.LOGIN_REQUEST,
  payload: values,
});

export const LoginRequestDSR = (values) => ({
  type: Types.LOGIN_REQUEST_DSR,
  payload: values,
});
export const LogoutRequest = () => ({
  type: Types.LOGOUT_REQUEST,
  payload: {},
});

export const InitialRequest = () => ({
  type: Types.INITIAL_REQUEST,
  payload: {},
});
