import { call, put, takeLatest } from "redux-saga/effects";
import * as Types from "../ActionTypes";
import { UserVerifyService } from "../../Services/UserVerifyService";

function* UserVerifySaga({ payload }) {
  try {
    const InboxResponse = yield call(UserVerifyService, payload);
    const response = InboxResponse.data;

    yield put({
      type: Types.USER_VERIFY_SUCCESS,
      payload: { ...response, userName: payload["sUsername"] },
    });
  } catch (error) {
    yield put({
      type: Types.USER_VERIFY_FAILURE,
      error: error?.response?.data?.error?.message,
    });
  }
}

function* watchUserVerify() {
  yield takeLatest(Types.USER_VERIFY_REQUEST, UserVerifySaga);
}
export default watchUserVerify;
