import * as Types from "../ActionTypes";
export const ViewContainerAction = ({ container_id }) => ({
  type: Types.VIEW_CONTAINER_REQUEST,
  payload: { container_id },
});
export const SelectContainerAction = (data) => ({
  type: Types.VIEW_CONTAINER_SELECT_BOOKING,
  payload: data,
});

export const ResetSelectedContainerAction = () => ({
  type: Types.VIEW_CONTAINER_RESET_SELECTED_BOOKING,
  payload: {},
});
