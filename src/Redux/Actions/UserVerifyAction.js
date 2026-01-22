import * as Types from "../ActionTypes";
export const UserVerifyRequest = ({ values }) => ({
  type: Types.USER_VERIFY_REQUEST,
  payload: values,
});
