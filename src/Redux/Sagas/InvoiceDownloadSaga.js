import { call, put, takeLatest } from "redux-saga/effects";
import * as Types from "../ActionTypes";
import { InvoiceDownloadService } from "../../Services/InvoiceDownloadService";

function* InvoiceDownloadSaga({ payload }) {
  try {
    const InvoiceDownloadResponse = yield call(InvoiceDownloadService, payload);

    // Extract filename from Content-Disposition header
    let filename = "document.pdf"; // Default filename
    const contentDisposition = InvoiceDownloadResponse.headers["content-disposition"];
    if (contentDisposition) {
      const match = contentDisposition.match(/filename="(.+?)"/);
      if (match && match.length > 1) {
        filename = match[1]; // Extracted filename
      }
    }

    const blob = new Blob([InvoiceDownloadResponse.data], { type: "application/pdf" });
    const url = window.URL.createObjectURL(blob);

    // Create a download link
    const link = document.createElement("a");
    link.href = url;
    link.download = filename
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    // const response = InvoiceDownloadResponse.data;
    yield put({
      type: Types.INVOICE_DOWNLOAD_SUCCESS,
    });
  } catch (error) {
    yield put({
      type: Types.INVOICE_DOWNLOAD_FAILURE,
      error: error?.response?.data?.error?.message,
    });
  }
}

function* watchInvoiceDownload() {
  yield takeLatest(Types.INVOICE_DOWNLOAD_REQUEST, InvoiceDownloadSaga);
}
export default watchInvoiceDownload;
