import * as Types from "../ActionTypes";
export const setShowMap = () => ({
  type: Types.GLOBAL_SHOW_MAP,
  payload: null,
});
export const setShowText = (val) => ({
  type: Types.GLOBAL_SHOW_TEXT,
  payload: val,
});
export const setOriginPort = (origin) => ({
  type: Types.GLOBAL_CHANGE_ORIGIN,
  payload: origin,
});
export const setDestinationPort = (destination) => ({
  type: Types.GLOBAL_CHANGE_DEST,
  payload: destination,
});
export const setShowQuote = (status) => ({
  type: Types.GLOBAL_SHOW_QUOTE,
  payload: status,
});
