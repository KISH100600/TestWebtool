import { Tooltip } from "primereact/tooltip";
import React from "react";
import "./Stepper.css";
import moment from "moment";
import TruncateText from "../TruncateText/TruncateText";

const Stepper = ({ milestones = [] }) => {
  return (
    <div
      className="stepper d-flex"
      style={{
        minWidth: "100%",
        width: "100%",
        overflowX: "hidden",
        scrollBehavior: "smooth",
        // justifyContent: "center",
      }}
    >
      {milestones.map((step, i) => {
        return (
          <div
            key={i + 1}
            className={`step-item step-item-${i + 1} ${
              step.status === "INPROGRESS" && "Inprogress"
            } ${step.status === "COMPLETED" && "Complete"}`}
          >
            <p className="m-0 step mb-1 d-flex justify-content-center align-items-center">
              <div
                style={{
                  backgroundColor: "#ACB8C4",
                  borderRadius: "50%",
                  width: "10.5px",
                  height: "10.5px",
                }}
              ></div>
            </p>
            <p className="m-0 " style={{ color: "#181E25" }}>
              <TruncateText text={step.milestone} length={15} />
            </p>
            <p className="m-0">
              {step.actualDate || step.plannedDate
                ? moment(step.actualDate || step.plannedDate).format(
                    "DD-MMM-YYYY"
                  )
                : "-"}
              {/* <DisplayTimeDifference
                  maxDate={
                    step.actualDate
                      ? moment(step.actualDate).format("DD-MMM-YYYY")
                      : ""
                  }
                  minDate={
                    step.plannedDate
                      ? moment(step.plannedDate).format("DD-MMM-YYYY")
                      : ""
                  }
                /> */}
            </p>
          </div>
        );
      })}
    </div>
  );
};

export default React.memo(Stepper);
