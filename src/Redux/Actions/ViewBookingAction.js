import * as Types from "../ActionTypes";
export const ViewBookingAction = ({ shipmentId }) => ({
  type: Types.VIEW_BOOKING_REQUEST,
  payload: { shipmentId },
});

export const SelectBookingAction = (data) => ({
  type: Types.VIEW_BOOKING_SELECT_BOOKING,
  payload: data,
});

export const ResetBookingAction = (data) => ({
  type: Types.VIEW_BOOKING_RESET_BOOKING,
  payload: data,
});
