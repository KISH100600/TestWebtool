import * as Types from "../ActionTypes";

export const QuotationRequest = ({ payload }) => ({
  type: Types.QUOTATION_REQUEST,
  payload: payload,
});

export const getQuotationList = (payload) => ({
  type: Types.QUOTATION_REQUEST,
  payload: payload,
});
export const resetQuotationData = () => ({
  type: Types.QUOTATION_RESET,
});
export const filterQuotationDataData = (payload) => ({
  type: Types.QUOTATION_FILTER_SUCCESS,
  payload,
});
