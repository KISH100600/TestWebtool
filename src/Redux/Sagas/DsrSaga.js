import { call, put, takeLatest } from "redux-saga/effects";
import * as Types from "../ActionTypes";
import { DsrReportService } from "../../Services/DsrReportService";

function* DsrSaga({ payload }) {
  try {
    const DsrReportResponse = yield call(DsrReportService, payload);
    const response = DsrReportResponse.data;
    yield put({
      type: Types.DSR_REPORT_SUCCESS,
      payload: response,
    });
  } catch (error) {
    console.log(error);
    yield put({
      type: Types.DSR_REPORT_FAILURE,
      error: error?.response?.data?.error?.message,
    });
  }
}

function* watchDsr() {
  yield takeLatest(Types.DSR_REPORT_REQUEST, DsrSaga);
}
export default watchDsr;
