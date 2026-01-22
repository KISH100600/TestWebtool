import * as Types from "../ActionTypes";
export const ViewTrackingAction = ({ shipmentId, type, saasId }) => ({
  type: Types.VIEW_TRACKING_REQUEST,
  payload: { shipmentId, type, saasId },
});

export const ResetTrackingAction = (data) => ({
  type: Types.VIEW_TRACKING_RESET_TRACKING,
  payload: data,
});
