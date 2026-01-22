import { call, put, takeLatest } from "redux-saga/effects";
import * as Types from "../ActionTypes";
import { ThemeService } from "../../Services/ThemeService";

function* TodoSaga() {
  console.log("On");

  try {
    const themeResponse = yield call(ThemeService);
    const response = themeResponse.data;
    yield put({
      type: Types.THEME_RESPONSE,
      payload: response,
    });
  } catch (error) {
    console.log(error);
  }
}

function* watchTodo() {
  yield takeLatest(Types.THEME_REQUEST, TodoSaga);
}
export default watchTodo;
