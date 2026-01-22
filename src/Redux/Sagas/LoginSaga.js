import { call, put, takeLatest } from "redux-saga/effects";
import * as Types from "../ActionTypes";
import { LoginDSRService, LoginService } from "../../Services/LoginService";
import {
  ErrorToastAlert,
  SuccessToastAlert,
} from "../../Components/Toast/Toast";
import { setAuthToken } from "../../Configs/App.config";

function* LoginSaga({ payload }) {
  try {
    const InboxResponse = yield call(LoginService, payload);
    if (InboxResponse.status == 200) {
      const response = InboxResponse.data;
      const saasId = payload.values.saas_id;

      yield put({
        type: Types.LOGIN_SUCCESS,
        payload: { ...response, saasId },
      });
      yield call(SuccessToastAlert, "Login Successfully!");
    } else {
      yield call(ErrorToastAlert, "Invalid Credentials!");

      yield put({
        type: Types.LOGIN_FAILURE,
        error: "Unexpected error occurred",
      });
    }
  } catch (error) {
    yield call(
      ErrorToastAlert,
      error?.response?.data?.message || "Unable to Login!"
    );

    yield put({
      type: Types.LOGIN_FAILURE,
      error:
        error?.response?.data?.error?.message || "Unexpected error occurred",
    });
  }
}
function* LoginDSRSaga({ payload }) {
  try {
    const InboxResponse = yield call(LoginDSRService, payload);
    if (InboxResponse.status == 200) {
      const response = InboxResponse.data;
      yield call(setAuthToken, response.token);
      yield put({
        type: Types.LOGIN_SUCCESS,
        payload: { ...response, dsrAuth: true },
      });
      yield call(SuccessToastAlert, "Login Successfully!");
    } else {
      yield call(ErrorToastAlert, "Invalid Credentials!");

      yield put({
        type: Types.LOGIN_FAILURE,
        error: "Unexpected error occurred",
      });
    }
  } catch (error) {
    yield call(ErrorToastAlert, "Unable to Login!");

    yield put({
      type: Types.LOGIN_FAILURE,
      error:
        error?.response?.data?.error?.message || "Unexpected error occurred",
    });
  }
}
function* watchLogin() {
  yield takeLatest(Types.LOGIN_REQUEST, LoginSaga);
  yield takeLatest(Types.LOGIN_REQUEST_DSR, LoginDSRSaga);
}
export default watchLogin;
