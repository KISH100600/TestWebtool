import { call, put, takeLatest } from "redux-saga/effects";
import * as Types from "../ActionTypes";
import { ViewContainerService } from "../../Services/ViewContainerService";

function* ViewContainerSaga({ payload }) {
  try {
    const ViewContainerResponse = yield call(ViewContainerService, payload);
    const response = ViewContainerResponse.data;
    yield put({
      type: Types.VIEW_CONTAINER_SUCCESS,
      payload: response,
    });
  } catch (error) {
    yield put({
      type: Types.VIEW_CONTAINER_FAILURE,
      error: error?.response?.data?.error?.message,
    });
  }
}

function* watchViewContainer() {
  yield takeLatest(Types.VIEW_CONTAINER_REQUEST, ViewContainerSaga);
}
export default watchViewContainer;
