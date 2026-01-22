import * as Types from "../ActionTypes";
export const DsrScheduleRequest = ({ payload }) => ({
  type: Types.DSR_SCHEDULE_REQUEST,
  payload: { payload },
});

export const DsrStartScheduleRequest = ({ payload }) => ({
  type: Types.DSR_START_SCHEDULE_REQUEST,
  payload: { payload },
});

export const deleteDsrScheduleRequest = () => ({
  type: Types.DSR_DELETE_SCHEDULE_REQUEST,
  payload: {},
});
