import { call, put, takeLatest } from 'redux-saga/effects';
import * as Types from "../ActionTypes";
import { CancelBookingService } from '../../Services/CancelBookingService';

function* CancelBookingSaga({ payload }) {
  try {
    const CancelBookingResponse = yield call(CancelBookingService, payload);
    const response = CancelBookingResponse.data;
    yield put({
      type: Types.CANCEL_BOOKING_SUCCESS,
      payload: response})
  } catch (error) {
    yield put({ type: Types.CANCEL_BOOKING_FAILURE, error: error?.response?.data?.error?.message })
  };
}


function* WatchCancelBooking() {

  yield takeLatest(Types.CANCEL_BOOKING_REQUEST, CancelBookingSaga);
}
export default WatchCancelBooking ;