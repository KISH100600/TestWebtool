import { call, put, takeLatest } from 'redux-saga/effects';
import * as Types from "../ActionTypes";
import { UploadDocumentService } from '../../Services/UploadDocumentService';

function* NotificationSaga({ payload }) {
  try {
    const BookingResponse = yield call(UploadDocumentService, payload);
    const response = BookingResponse.data;
    yield put({
      type: Types.NOTIFICATION_SUCCESS,
      payload: response})
  } catch (error) {
    yield put({ type: Types.NOTIFICATION_FAILURE, error: error?.response?.data?.error?.message })
  };
}

function* WatchNotification() {
  yield takeLatest(Types.NOTIFICATION_REQUEST, NotificationSaga);
}
export default WatchNotification;