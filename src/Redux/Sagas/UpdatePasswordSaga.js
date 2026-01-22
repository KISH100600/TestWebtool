import { call, put, takeLatest } from "redux-saga/effects";
import * as Types from "../ActionTypes";
import { UpdatePasswordService } from "../../Services/UpdatePasswordService";
import { SuccessToastAlert } from "../../Components/Toast/Toast";
import { removeAuthToken } from "../../Configs/App.config";
import Cookies from "js-cookie";

export function* updatePasswordSaga(action) {
  try {
    const response = yield call(UpdatePasswordService, action);
    const data = response.data;
    yield put({ type: Types.UPDATE_PASSWORD_SUCCESS, payload: data });

    yield call(SuccessToastAlert, "Password updated successfully!");

    removeAuthToken();
    Cookies.remove("jwtToken");
    Cookies.remove("loginInfo");
    Cookies.remove("profileToken");
    localStorage.removeItem("store");

    yield put({ type: Types.LOGOUT_REQUEST });

    window.location.href = "/";
  } catch (error) {
    yield put({
      type: Types.UPDATE_PASSWORD_FAILURE,
      error:
        error?.response?.data?.message ||
        error?.response?.data?.error?.message ||
        "Failed to update password",
    });
  }
}

function* watchUpdatePassword() {
  yield takeLatest(Types.UPDATE_PASSWORD_REQUEST, updatePasswordSaga);
}
export default watchUpdatePassword;
