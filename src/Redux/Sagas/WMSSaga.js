import { call, put, takeLatest } from "redux-saga/effects";
import * as Types from "../ActionTypes";
import {
  GDNService,
  GRNService,
  StockAgingService,
  StockLedgerService,
  StockMovementService,
  StockService,
} from "../../Services/WMSService";
import moment from "moment";

function* GRNSummarySaga({ payload }) {
  try {
    const GRNResponse = yield call(GRNService, payload);
    const response = GRNResponse?.data;

    yield put({
      type: Types.GET_GRN_SUMMARY_RESPONSE,
      payload: response.grnSummary,
    });
  } catch (error) {
    yield put({
      type: Types.WMS_FAILURE,
      error: error?.response?.data?.error?.message,
    });
  }
}
function* GDNSummarySaga({ payload }) {
  try {
    const GDNResponse = yield call(GDNService, payload);
    const response = GDNResponse?.data;

    yield put({
      type: Types.GET_GDN_SUMMARY_RESPONSE,
      payload: response.gdnSummary,
    });
  } catch (error) {
    yield put({
      type: Types.WMS_FAILURE,
      error: error.response.data.error.message,
    });
  }
}

function* StockSummarySaga({ payload }) {
  try {
    const StockResponse = yield call(StockService, payload);
    const response = StockResponse?.data;
    yield put({
      type: Types.GET_STOCK_SUMMARY_RESPONSE,
      payload: response.stockSummary,
    });
  } catch (error) {
    yield put({
      type: Types.WMS_FAILURE,
      error: error.response.data.error.message,
    });
  }
}

function* StockAgingSaga({ payload }) {
  try {
    const StockResponse = yield call(StockAgingService, payload);
    const response = StockResponse?.data;
    yield put({
      type: Types.GET_STOCK_AGING_RESPONSE,
      payload: response.stockAgeing,
    });
  } catch (error) {
    yield put({
      type: Types.WMS_FAILURE,
      error: error.response.data.error.message,
    });
  }
}

function* StockLedgerSaga({ payload }) {
  try {
    const StockResponse = yield call(StockLedgerService, payload);
    const response = StockResponse?.data;
    yield put({
      type: Types.GET_STOCK_LEDGER_RESPONSE,
      payload: response.stockLedger,
    });
  } catch (error) {
    yield put({
      type: Types.WMS_FAILURE,
      error: error.response.data.error.message,
    });
  }
}

function* StockMovementSaga({ payload }) {
  try {
    const StockResponse = yield call(StockMovementService, payload);
    const response = StockResponse?.data;
    yield put({
      type: Types.GET_STOCK_MOVEMENT_RESPONSE,
      payload: response.stockMovement,
    });
  } catch (error) {
    yield put({
      type: Types.WMS_FAILURE,
      error: error.response.data.error.message,
    });
  }
}

function* watchWMS() {
  yield takeLatest(Types.GET_GRN_SUMMARY_REQUEST, GRNSummarySaga);
  yield takeLatest(Types.GET_GDN_SUMMARY_REQUEST, GDNSummarySaga);
  yield takeLatest(Types.GET_STOCK_SUMMARY_REQUEST, StockSummarySaga);
  yield takeLatest(Types.GET_STOCK_AGING_REQUEST, StockAgingSaga);
  yield takeLatest(Types.GET_STOCK_LEDGER_REQUEST, StockLedgerSaga);
  yield takeLatest(Types.GET_STOCK_MOVEMENT_REQUEST, StockMovementSaga);
}
export default watchWMS;
