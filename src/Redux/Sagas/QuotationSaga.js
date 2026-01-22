import { call, put, takeLatest } from "redux-saga/effects";
import * as Types from "../ActionTypes";
import { QuotationService } from "../../Services/QuotationService";

function* QuotationSaga({ payload }) {
  try {
    const BookingResponse = yield call(QuotationService, payload);
    const response = BookingResponse.data;
    yield put({
      type: Types.QUOTATION_SUCCESS,
      payload: response,
    });
  } catch (error) {
    yield put({
      type: Types.QUOTATION_FAILURE,
      error: error?.response?.data?.error?.message,
    });
  }
}

function* watchQuotation() {
  yield takeLatest(Types.QUOTATION_REQUEST, QuotationSaga);
}
export default watchQuotation;
