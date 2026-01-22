import { call, put, takeLatest } from 'redux-saga/effects';
import * as Types from "../ActionTypes";
import { TodoService } from '../../Services/ShipmentCountService';

function* TodoSaga({ payload }) {
  try {
    const todoResponse = yield call(TodoService, payload);
    const response = todoResponse.data;
    yield put({
      type: Types.TODO_SUCCESS,
      payload: response})
  } catch (error) {
    yield put({ type: Types.TODO_FAILURE, error: error?.response?.data?.error?.message })
  };
}


function* watchTodo() {

  yield takeLatest(Types.TODO_REQUEST, TodoSaga);
}
export default watchTodo;
