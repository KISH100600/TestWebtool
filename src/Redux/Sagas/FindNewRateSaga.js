import { call, put, takeLatest } from 'redux-saga/effects';
import * as Types from "../ActionTypes";
import { FindNewRateService } from '../../Services/FindNewRateService';

function* FindNewRateSaga({ payload }) {
  try {
    const findRateResponse = yield call(FindNewRateService, payload);
    const response = findRateResponse.data;
    yield put({
      type: Types.FIND_NEW_RATE_SUCCESS,
      payload: response
    })
  } catch (error) {
    yield put({ type: Types.FIND_NEW_RATE_FAILURE, error: error?.response?.data?.error?.message })
  };
}


function* watchFindNewRate() {
  yield takeLatest(Types.FIND_NEW_RATE_REQUEST, FindNewRateSaga);
}
export default watchFindNewRate;
