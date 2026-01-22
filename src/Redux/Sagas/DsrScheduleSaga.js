import { call, put, takeLatest } from "redux-saga/effects";
import * as Types from "../ActionTypes";
import {
  DeleteDsrScheduleService,
  DsrScheduleService,
  DsrStartScheduleService,
} from "../../Services/DsrScheduleService";
import {
  ErrorToastAlert,
  SuccessToastAlert,
} from "../../Components/Toast/Toast";

function* DsrScheduleSaga({ payload }) {
  try {
    const DsrScheduleResponse = yield call(DsrScheduleService, payload);
    const response = DsrScheduleResponse.data;
    yield put({
      type: Types.DSR_SCHEDULE_SUCCESS,
      payload: response,
    });
  } catch (error) {
    yield put({
      type: Types.DSR_SCHEDULE_FAILURE,
      error: error?.response?.data?.error?.message,
    });
  }
}
function* DsrStartSchedulerSaga({ payload }) {
  try {
    const DsrScheduleResponse = yield call(DsrStartScheduleService, payload);
    const response = DsrScheduleResponse.data;
    yield put({
      type: Types.DSR_START_SCHEDULE_SUCCESS,
      payload: response,
    });
    SuccessToastAlert("Scheduled successfully!");
  } catch (error) {
    ErrorToastAlert("Unable to start the scheduler!");
    yield put({
      type: Types.DSR_START_SCHEDULE_FAILURE,
      error: error?.response?.data?.error?.message,
    });
  }
}

function* DeleteDsrSchedulerSaga({ payload }) {
  try {
    const DsrScheduleResponse = yield call(DeleteDsrScheduleService);
    const response = DsrScheduleResponse.data;
    yield put({
      type: Types.DSR_DELETE_SCHEDULE_SUCCESS,
      payload: response,
    });
    SuccessToastAlert("Scheduler UnSubscribed!");
  } catch (error) {
    ErrorToastAlert("Unable to UnSubscribe the scheduler!");
    yield put({
      type: Types.DSR_DELETE_SCHEDULE_FAILURE,
      error: error?.response?.data?.error?.message,
    });
  }
}
function* watchDsrSchedule() {
  yield takeLatest(Types.DSR_SCHEDULE_REQUEST, DsrScheduleSaga);
  yield takeLatest(Types.DSR_START_SCHEDULE_REQUEST, DsrStartSchedulerSaga);
  yield takeLatest(Types.DSR_DELETE_SCHEDULE_REQUEST, DeleteDsrSchedulerSaga);
}

export default watchDsrSchedule;
