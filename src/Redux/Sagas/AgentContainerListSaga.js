import { call, put, takeLatest } from "redux-saga/effects";
import * as Types from "../ActionTypes";
import { ContainerService } from "../../Services/AgentContainerListService";

function* ContainerSaga({ payload }) {
  try {
    const ContainerResponse = yield call(ContainerService, payload);
    const response = ContainerResponse.data;
    yield put({
      type: Types.AGENT_CONTAINER_SUCCESS,
      payload: response,
    });
  } catch (error) {
    yield put({
      type: Types.AGENT_CONTAINER_FAILURE,
      error: error?.response?.data?.error?.message,
    });
  }
}

function* watchContainer() {
  yield takeLatest(Types.AGENT_CONTAINER_REQUEST, ContainerSaga);
}
export default watchContainer;
