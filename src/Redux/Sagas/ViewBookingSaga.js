import { call, put, takeLatest } from "redux-saga/effects";
import * as Types from "../ActionTypes";
import { ViewBookingService } from "../../Services/ViewBookingService";

function* ViewBookingSaga({ payload }) {
  try {
    const BookingResponse = yield call(ViewBookingService, {
      shipmentId: payload["id"],
    });
    const response = BookingResponse?.data;
    yield put({
      type: Types.VIEW_BOOKING_SUCCESS,
      payload: response,
    });
  } catch (error) {
    yield put({
      type: Types.VIEW_BOOKING_FAILURE,
      error: error?.response?.data?.error?.message,
    });
  }
}

function* watchViewBooking() {
  yield takeLatest(Types.VIEW_BOOKING_SELECT_BOOKING, ViewBookingSaga);
}
export default watchViewBooking;
