import { call, put, takeLatest } from 'redux-saga/effects';
import * as Types from "../ActionTypes";
import InvoiceReportService from '../../Services/InvoiceReportService';

function* InvoiceReportSaga({ payload }) {
  try {
    const InvoiceReportResponse = yield call(InvoiceReportService, payload);
    const response = InvoiceReportResponse.data;
    yield put({
      type: Types.INVOICE_REPORT_SUCCESS,
      payload: response})
  } catch (error) {
    yield put({ type: Types.INVOICE_REPORT_FAILURE, error: error?.response?.data?.error?.message })
  };
}


function* watchInvoiceReport() {
  yield takeLatest(Types.INVOICE_REPORT_REQUEST, InvoiceReportSaga);
}
export default watchInvoiceReport;
