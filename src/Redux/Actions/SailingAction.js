import * as Types from "../ActionTypes";
export const sailingRequest = (params) => ({
  type: Types.SAILING_REQUEST,
  payload: params,
});

export const getOriginPortRequest = (params) => ({
  type: Types.ORIGIN_PORT_REQUEST,
  payload: params,
});

export const getDestinationPortRequest = (params) => ({
  type: Types.DESTINATION_PORT_REQUEST,
  payload: params,
});
