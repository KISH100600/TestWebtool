import React, { useState } from "react";
import { TiTick } from "react-icons/ti";
import { CiEdit } from "react-icons/ci";
import { useDispatch, useSelector } from "react-redux";
import {
  disableUpdateEventCodes,
  hidableEventCodes,
  isAdmin,
  isAgent,
} from "../../Configs/App.config";
import DateUpdatePopUp from "./Components/DateUpdatePopUp";
import { updateMilestoneDate } from "../../Redux/Actions/BookingAction";
import { IconButton, Tooltip } from "@mui/material";

const StepperColumn = ({
  step = [],
  fullEditStatus,
  importData,
  exportData,
}) => {
  const dispatch = useDispatch();
  const { loginUserData } = useSelector((state) => state.Login);
  const { themeDetails } = useSelector((state) => state.Theme);

  const [openMilestonePopup, setOpenMilestonePopup] = useState(false);

  const { selectedShipmentDetails = [], selectedBookingdata } = useSelector(
    (state) => state.ViewBooking
  );
  const [selectedBooking = {}] = selectedShipmentDetails || [];

  const { shipmentSummary = {} } = selectedBooking;

  const updateMilestone = (act, est) => {
    dispatch(
      updateMilestoneDate({
        data: {
          shipmentId: shipmentSummary.id, //21608,
          masterId: shipmentSummary.masterId, //8728,
          shipmentUid: shipmentSummary.shipment, //"SHP0022001",
          eventCode: openMilestonePopup.eventCode,
          eventDate: act,
          estimatedDate: est,
          group: shipmentSummary.groupCompanyId,
          company: shipmentSummary.companyId,
          branch: shipmentSummary.branchId,
        },
        selectedBooking: selectedBookingdata,
      })
    );
    setOpenMilestonePopup(null);
  };
  return (
    <div
      className="stepper_column d-flex flex-column justify-content-between"
      style={{ maxWidth: "100%" }}
    >
      {step
        .filter((item) => !hidableEventCodes.includes(item.eventCode))
        .toSorted((a, b) => a.id - b.id)
        .map((step, i) => {
          const editDisabledStatus =
            !shipmentSummary.masterId &&
            disableUpdateEventCodes.some((item) => item == step.eventCode);
          return (
            <div className="d-flex flex-row step-item" key={i}>
              <div
                className={`me-3 ${
                  step.status === "COMPLETED" ? "complete" : ""
                }`}
                style={{ zIndex: "1" }}
              >
                <div className="m-0 step">
                  {step.status === "COMPLETED" ? (
                    <TiTick size={20} color="white" />
                  ) : (
                    <div
                      style={{
                        backgroundColor: "#ACB8C4",
                        borderRadius: "50%",
                        width: "10px",
                        height: "10px",
                      }}
                    ></div>
                  )}
                </div>
              </div>
              <div className="step_body">
                <p className="m-0" style={{ color: "#181E25" }}>
                  {step.milestone} &nbsp; &nbsp;
                  {(isAgent(loginUserData) || isAdmin(loginUserData)) &&
                  step.eventCode != "101" &&
                  (fullEditStatus ||
                    (exportData &&
                      (step.eventCode == "201" || step.eventCode == "203")) ||
                    (importData && step.eventCode == "203")) ? (
                    <Tooltip
                      placement="bottom"
                      title={
                        editDisabledStatus
                          ? "Link Master to Update Milestone"
                          : "Update Milestone"
                      }
                    >
                      <span>
                        <IconButton
                          aria-describedby="filterColumnsPopOver"
                          size="small"
                          disabled={editDisabledStatus}
                          onClick={() =>
                            !editDisabledStatus && setOpenMilestonePopup(step)
                          }
                          sx={{
                            cursor: editDisabledStatus
                              ? "not-allowed"
                              : "pointer",
                            color: themeDetails.buttonColor,
                          }}
                        >
                          <CiEdit />
                        </IconButton>
                      </span>
                    </Tooltip>
                  ) : null}
                </p>
                <p className="m-0">{step.description}</p>
              </div>
            </div>
          );
        })}
      <DateUpdatePopUp
        existingAct={openMilestonePopup?.eventDate}
        existingEst={openMilestonePopup?.planedDate}
        open={openMilestonePopup}
        close={() => setOpenMilestonePopup(null)}
        onSave={updateMilestone}
        eventCode={openMilestonePopup?.eventCode}
        disableETA={exportData && openMilestonePopup?.eventCode == "203"}
        disableATA={importData && openMilestonePopup?.eventCode == "203"}
      />
    </div>
  );
};

export default React.memo(StepperColumn);
