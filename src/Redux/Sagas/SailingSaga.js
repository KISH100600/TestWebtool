import { call, put, takeLatest } from "redux-saga/effects";
import * as Types from "../ActionTypes";
import { PortListService, SailingService } from "../../Services/SailingService";

function* SailingSaga({ payload }) {
  try {
    const sailingResponse = yield call(SailingService, payload);
    const response = sailingResponse?.data;
    yield put({
      type: Types.SAILING_SUCCESS,
      payload: response,
    });
  } catch (error) {
    yield put({
      type: Types.SAILING_FAILURE,
      error: error?.response?.data?.error?.message,
    });
  }
}
function* OriginPortSaga({ payload }) {
  try {
    const sailingResponse = yield call(PortListService, payload);
    const response = sailingResponse?.data;
    yield put({
      type: Types.ORIGIN_PORT_RESPONSE,
      payload: response,
    });
  } catch (error) {
    yield put({
      type: Types.SAILING_FAILURE,
      error: error?.response?.data?.error?.message,
    });
  }
}
function* DestinationPortSaga({ payload }) {
  try {
    const sailingResponse = yield call(PortListService, payload);
    const response = sailingResponse?.data;
    yield put({
      type: Types.DESTINATION_PORT_RESPONSE,
      payload: response,
    });
  } catch (error) {
    yield put({
      type: Types.SAILING_FAILURE,
      error: error?.response?.data?.error?.message,
    });
  }
}
function* watchSailing() {
  yield takeLatest(Types.SAILING_REQUEST, SailingSaga);
  yield takeLatest(Types.ORIGIN_PORT_REQUEST, OriginPortSaga);
  yield takeLatest(Types.DESTINATION_PORT_REQUEST, DestinationPortSaga);
}
export default watchSailing;
