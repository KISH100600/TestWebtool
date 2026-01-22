import { call, put, takeLatest } from "redux-saga/effects";
import * as Types from "../ActionTypes";
import { QuickBookingService } from "../../Services/QuickBookingService";

function* QuickBookingSaga({payload}) {
  try {
    const QBookingResponse = yield call(QuickBookingService, payload);
    const response = QBookingResponse.data;
    yield put({
      type: Types.QUICK_BOOKING_SUCCESS,
      payload: response,
    });
  } catch (error) {
    yield put({
      type: Types.QUICK_BOOKING_FAILURE,
      error: error?.response?.data?.error?.message,
    });
  }
}

function* watchQuickBooking() {
  yield takeLatest(Types.QUICK_BOOKING_REQUEST, QuickBookingSaga);
}
export default watchQuickBooking;
