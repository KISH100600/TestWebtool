import { call, put, takeLatest } from "redux-saga/effects";
import * as Types from "../ActionTypes";
import { ForgotPswdService } from "../../Services/ForgotPswdService";
import {
  ErrorToastAlert,
  SuccessToastAlert,
} from "../../Components/Toast/Toast";

function* ForgetPswdSaga({ payload }) {
  try {
    const forgotPasswordResponse = yield call(ForgotPswdService, payload);
    const response = forgotPasswordResponse.data;
    if (forgotPasswordResponse.status == 200) {
      yield put({
        type: Types.FORGETPSWD_SUCCESS,
        payload: response,
      });
      yield call(SuccessToastAlert, "Password Sent Successfully!");
      yield call((window.location.href = "/"));
    } else {
      yield put({
        type: Types.FORGETPSWD_FAILURE,
        payload: response,
      });
      yield call(ErrorToastAlert, response?.message);
    }
  } catch (error) {
    yield put({
      type: Types.FORGETPSWD_FAILURE,
      error: error?.response?.data?.error?.message,
    });
    yield call(ErrorToastAlert, error?.response?.data?.message);
  }
}

function* watchForgetPswd() {
  yield takeLatest(Types.FORGETPSWD_REQUEST, ForgetPswdSaga);
}
export default watchForgetPswd;
