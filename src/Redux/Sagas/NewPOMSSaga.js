import { call, put, takeLatest } from "redux-saga/effects";
import * as Types from "../ActionTypes";
import {
  POMSService,
  POMSViewBookingService,
} from "../../Services/NewPOMSService";

function* POSaga({ payload }) {
  try {
    const POResponse = yield call(POMSService, payload);
    const response = POResponse?.data;

    yield put({
      type: Types.POMS_PO_DATA_RESPONSE,
      payload: response,
    });
  } catch (error) {
    yield put({
      type: Types.POMS_PO_DATA_FAILIURE,
      error: error?.response?.data?.error?.message,
    });
  }
}

function* SupplierSaga({ payload }) {
  try {
    const POResponse = yield call(POMSService, payload);
    const response = POResponse?.data;

    yield put({
      type: Types.POMS_SUPPLIER_DATA_RESPONSE,
      payload: response,
    });
  } catch (error) {
    yield put({
      type: Types.POMS_SUPPLIER_DATA_FAILIURE,
      error: alert.error(error?.response?.data?.error?.message),
    });
  }
}

function* CountrySaga({ payload }) {
  try {
    const POResponse = yield call(POMSService, payload);
    const response = POResponse?.data;

    yield put({
      type: Types.POMS_COUNTRY_DATA_RESPONSE,
      payload: response,
    });
  } catch (error) {
    yield put({
      type: Types.POMS_COUNTRY_DATA_FAILIURE,
      error: alert.error(error?.response?.data?.error?.message),
    });
  }
}

function* ProductSaga({ payload }) {
  try {
    const POResponse = yield call(POMSService, payload);
    const response = POResponse?.data;

    yield put({
      type: Types.POMS_PRODUCT_DATA_RESPONSE,
      payload: response,
    });
  } catch (error) {
    yield put({
      type: Types.POMS_PRODUCT_DATA_FAILIURE,
      error: alert.error(error?.response?.data?.error?.message),
    });
  }
}

function* POMSBookingDataSaga({ payload }) {
  try {
    const POResponse = yield call(POMSViewBookingService, payload);
    // const response = POResponse?.data?.customercode;
    const response = POResponse?.data

    yield put({
      type: Types.POMS_VIEW_BOOKING_BOOKING_RESPONSE,
      payload: response,
    });
  } catch (error) {
    yield put({
      type: Types.POMS_VIEW_BOOKING_FAILIURE,
      error: error?.response?.data?.error?.message,
    });
  }
}
function* watchPOMSPO() {
  yield takeLatest(Types.POMS_PO_DATA_REQUEST, POSaga);
  yield takeLatest(Types.POMS_SUPPLIER_DATA_REQUEST, SupplierSaga);
  yield takeLatest(Types.POMS_COUNTRY_DATA_REQUEST, CountrySaga);
  yield takeLatest(Types.POMS_PRODUCT_DATA_REQUEST, ProductSaga);
  yield takeLatest(Types.POMS_SELECT_BOOKING, POMSBookingDataSaga);
}
export default watchPOMSPO;
