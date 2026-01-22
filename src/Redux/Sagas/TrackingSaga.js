import { call, put, takeLatest } from "redux-saga/effects";
import * as Types from "../ActionTypes";
import { ViewTrackingService } from "../../Services/TrackingService";
import { ErrorToastAlert } from "../../Components/Toast/Toast";

function* ViewTrackingSaga({ payload }) {
  try {
    const response = yield call(
      ViewTrackingService,
      payload.shipmentId,
      payload.type,
    );
    yield put({
      type: Types.VIEW_TRACKING_SUCCESS,
      payload: response.data,
    });
  } catch (error) {
    yield put({
      type: Types.VIEW_TRACKING_FAILURE,
      payload: error?.message,
    });
    yield call(ErrorToastAlert, error?.response?.data?.message);
  }
}

function* watchViewTracking() {
  yield takeLatest(Types.VIEW_TRACKING_REQUEST, ViewTrackingSaga);
}

export default watchViewTracking;
