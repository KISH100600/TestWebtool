import { RESET_DSR, SAVE_DSR_REQUEST } from "../ActionTypes";
export const SaveDsrReqeust = (payload) => ({
  type: SAVE_DSR_REQUEST,
  payload,
});
export const resetDSRData = () => ({
  type: RESET_DSR,
});
