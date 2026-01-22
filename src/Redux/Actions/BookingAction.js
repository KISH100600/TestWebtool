import {
  BOOKING_REQUEST,
  BOOKING_FILTER_SUCCESS,
  BOOKING_RESET,
  DOCUMENT_TYPE_REQUEST,
  CHANGE_BOOKING_HEADER,
  AGENT_BOOKING_REQUEST,
  AGENT_DOCUMENT_UPLOAD_REQUEST,
  AGENT_DOCUMENT_DELETE_REQUEST,
  MILESTONE_UPDATE_REQUEST,
} from "../ActionTypes";

export const bookingRequest = (payload) => ({
  type: BOOKING_REQUEST,
  payload: { payload },
});

export const agentBookingRequest = (payload) => ({
  type: AGENT_BOOKING_REQUEST,
  payload: { payload },
});

export const updateMilestoneDate = (payload) => ({
  type: MILESTONE_UPDATE_REQUEST,
  payload,
});

export const agentDocumentUploadRequest = (payload) => ({
  type: AGENT_DOCUMENT_UPLOAD_REQUEST,
  payload,
});

export const agentDocumentDeleteRequest = (payload) => ({
  type: AGENT_DOCUMENT_DELETE_REQUEST,
  payload,
});

export const filterBookingData = (data) => ({
  type: BOOKING_FILTER_SUCCESS,
  payload: data,
});

export const resetBookingData = (data) => ({
  type: BOOKING_RESET,
  payload: data,
});

export const getDocumentTypes = () => ({
  type: DOCUMENT_TYPE_REQUEST,
});

export const changeBookingHeader = (headerArray) => ({
  type: CHANGE_BOOKING_HEADER,
  payload: headerArray,
});
