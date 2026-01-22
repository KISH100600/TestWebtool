//BookingAction

import * as Types from "../ActionTypes";
export const getPOData = (payload) => ({
  type: Types.POMS_PO_DATA_REQUEST,
  payload,
});
export const getPOSupplierData = (payload) => ({
  type: Types.POMS_SUPPLIER_DATA_REQUEST,
  payload,
});
export const getPOCountryData = (payload) => ({
  type: Types.POMS_COUNTRY_DATA_REQUEST,
  payload,
});
export const getPOProductData = (payload) => ({
  type: Types.POMS_PRODUCT_DATA_REQUEST,
  payload,
});

export const selectPOMSBooking = (payload) => ({
  type: Types.POMS_SELECT_BOOKING,
  payload,
});

export const removePOMSBooking = (payload) => ({
  type: Types.POMS_REMOVE_BOOKING,
  payload,
});

export const changePOMSPurchaseHeader = (headerArray) => ({
  type: Types.POMS_PURCHASE_ORDER_HEADER,
  payload: headerArray,
});
export const changePOMSSupplierHeader = (headerArray) => ({
  type: Types.POMS_SUPPLIER_HEADER,
  payload: headerArray,
});
export const changePOMSCountryHeader = (headerArray) => ({
  type: Types.POMS_COUNTRY_HEADER,
  payload: headerArray,
});
export const changePOMSProductHeader = (headerArray) => ({
  type: Types.POMS_PRODUCT_HEADER,
  payload: headerArray,
});

