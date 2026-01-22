import { call, put, takeLatest } from "redux-saga/effects";
import * as Types from "../ActionTypes";
import { ProfileService } from "../../Services/ProfileService";
import Cookies from "js-cookie";

function* ProfileSaga() {
  try {
    const BookingResponse = yield call(ProfileService);
    const response = BookingResponse.data;
    const filteredResponse = response?.webUserDetails?.filter(
      (item) => item?.isPrimary === "Yes"
    );

    Cookies.set(
      "profileToken",
      JSON.stringify(
        filteredResponse.length
          ? filteredResponse[0]
          : response?.webUserDetails[0]
      ),
      { expires: 7 }
    ); // Save for 7 days
    yield put({
      type: Types.PROFILE_SUCCESS,
      payload: response,
    });
  } catch (error) {
    yield put({
      type: Types.PROFILE_FAILURE,
      error: error?.response?.data?.error?.message,
    });
  }
}

function* watchProfile() {
  yield takeLatest(Types.PROFILE_REQUEST, ProfileSaga);
}
export default watchProfile;
