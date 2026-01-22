import { call, put, takeLatest } from 'redux-saga/effects';
import * as Types from "../ActionTypes";
import { UploadDocumentService } from '../../Services/UploadDocumentService';

function* uploadDocumentSaga({ payload }) {
  try {
    const BookingResponse = yield call(UploadDocumentService, payload);
    const response = BookingResponse.data;
    yield put({
      type: Types.UPLOAD_DOCUMENT_SUCCESS,
      payload: response})
  } catch (error) {
    yield put({ type: Types.UPLOAD_DOCUMENT_FAILURE, error: error?.response?.data?.error?.message })
  };
}


function* watchUploadDocument() {
  yield takeLatest(Types.UPLOAD_DOCUMENT_REQUEST, uploadDocumentSaga);
}
export default watchUploadDocument;