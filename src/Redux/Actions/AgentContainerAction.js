//AgentContainerAction

import * as Types from "../ActionTypes";
export const containerRequest = ({ payload }) => ({
  type: Types.AGENT_CONTAINER_REQUEST,
  payload: { payload },
});

export const filterContainerData = (data) => ({
  type: Types.AGENT_CONTAINER_FILTER_SUCCESS,
  payload: data,
});
