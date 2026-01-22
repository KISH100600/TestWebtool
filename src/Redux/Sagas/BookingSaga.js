import { call, put, takeLatest } from "redux-saga/effects";
import * as Types from "../ActionTypes";
import {
  AgentBookingService,
  BookingService,
  DocumentDeleteService,
  DocumentTypesService,
  DocumentUploadService,
  MilestoneUpdateService,
} from "../../Services/BookingService";
import { ViewBookingAction } from "../Actions/ViewBookingAction";
import { SuccessToastAlert } from "../../Components/Toast/Toast";

function* BookingSaga({ payload }) {
  try {
    const BookingResponse = yield call(BookingService, payload);
    const response = BookingResponse["data"];
    yield put({
      type: Types.BOOKING_SUCCESS,
      payload: response,
    });
  } catch (error) {
    yield put({
      type: Types.BOOKING_FAILURE,
      error: error?.response?.data?.error?.message,
    });
  }
}
function* AgentBookingSaga({ payload }) {
  try {
    const BookingResponse = yield call(AgentBookingService, payload);
    const response = BookingResponse["data"];
    yield put({
      type: Types.BOOKING_SUCCESS,
      payload: response,
    });
  } catch (error) {
    yield put({
      type: Types.BOOKING_FAILURE,
      error: error?.response?.data?.error?.message,
    });
  }
}

function* DocumentTypesSaga() {
  try {
    const BookingResponse = yield call(DocumentTypesService);
    const response = BookingResponse["data"];
    yield put({
      type: Types.DOCUMENT_TYPE_SUCCESS,
      payload: response,
    });
  } catch (error) {
    console.log(error);
  }
}

function* DocumentUploadSaga({ payload }) {
  try {
    const docResponse = yield call(DocumentUploadService, payload["data"]);
    const response = docResponse["data"];
    yield put({
      type: Types.VIEW_BOOKING_SELECT_BOOKING,
      payload: payload["selectedBooking"],
    });
    yield put(SuccessToastAlert, "Documents Uploaded!");
  } catch (error) {
    console.log(error);
  }
}

function* MilestoneUpdateSaga({ payload }) {
  try {
    const docResponse = yield call(MilestoneUpdateService, payload["data"]);
    const response = docResponse["data"];
    yield put({
      type: Types.VIEW_BOOKING_SELECT_BOOKING,
      payload: payload["selectedBooking"],
    });
    yield put(SuccessToastAlert, "Milestone Updated!");
  } catch (error) {
    console.log(error);
  }
}

function* DocumentDeleteSaga({ payload }) {
  try {
    const docResponse = yield call(DocumentDeleteService, payload["docId"]);
    const response = docResponse["data"];
    yield put({
      type: Types.VIEW_BOOKING_SELECT_BOOKING,
      payload: payload["selectedBooking"],
    });
    yield put(SuccessToastAlert, "Document Deleted!");
  } catch (error) {
    console.log(error);
  }
}
function* watchBooking() {
  yield takeLatest(Types.BOOKING_REQUEST, BookingSaga);
  yield takeLatest(Types.AGENT_BOOKING_REQUEST, AgentBookingSaga);
  yield takeLatest(Types.DOCUMENT_TYPE_REQUEST, DocumentTypesSaga);
  yield takeLatest(Types.AGENT_DOCUMENT_UPLOAD_REQUEST, DocumentUploadSaga);
  yield takeLatest(Types.AGENT_DOCUMENT_DELETE_REQUEST, DocumentDeleteSaga);
  yield takeLatest(Types.MILESTONE_UPDATE_REQUEST, MilestoneUpdateSaga);
}
export default watchBooking;
