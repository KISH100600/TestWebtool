import { call, put, takeLatest } from 'redux-saga/effects';
import * as Types from "../ActionTypes";
import { MapService  } from '../../Services/MapService';

function* MapSaga() {
  try {
    const MapResponse = yield call(MapService);
    const response = MapResponse.data;
    
    yield put({
      type: Types.MAP_SUCCESS,
      payload: response
    })
  } catch (error) {
    yield put({ type: Types.MAP_FAILURE, error: error?.response?.data?.error?.message })
  };
}


function* watchMap() {
  yield takeLatest(Types.MAP_REQUEST, MapSaga);
}
export default watchMap;
