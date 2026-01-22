import { call, put, takeLatest } from 'redux-saga/effects';
import * as Types from "../ActionTypes";
import { DsrDownloadService } from '../../Services/DsrDowloadService';

function* DsrDownloadSaga({payload}) {
  try {
    const DsrDownloadResponse = yield call(DsrDownloadService,payload);
    const response = DsrDownloadResponse.data;
    yield put({
      type: Types.DSR_DOWNLOAD_SUCCESS,
      payload: response})
  } catch (error) {
    yield put({ type: Types.DSR_DOWNLOAD_FAILURE, error: error?.response?.data?.error?.message })
  };
}


function* watchDsrDownload() {
  yield takeLatest(Types.DSR_DOWNLOAD_REQUEST, DsrDownloadSaga);
}
export default watchDsrDownload;