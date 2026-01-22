import { call, put, takeLatest } from "redux-saga/effects";
import * as Types from "../ActionTypes";
import { SaveDsrService } from "../../Services/SaveDsrService";
import {
  ErrorToastAlert,
  SuccessToastAlert,
} from "../../Components/Toast/Toast";

function* SaveDsrSaga({ payload }) {
  try {
    const BookingResponse = yield call(SaveDsrService, payload);
    const response = BookingResponse.data;

    yield put({
      type: Types.SAVE_DSR_SUCCESS,
      payload: response,
    });
    SuccessToastAlert("Columns are saved successfully");
  } catch (error) {
    yield put({
      type: Types.SAVE_DSR_FAILURE,
      error: error?.response?.data?.error?.message,
    });
    ErrorToastAlert("Columns are not saved");
  }
}

function* watchSaveDsr() {
  yield takeLatest(Types.SAVE_DSR_REQUEST, SaveDsrSaga);
}
export default watchSaveDsr;
