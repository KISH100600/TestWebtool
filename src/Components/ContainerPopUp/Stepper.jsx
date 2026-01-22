import { Tooltip } from "primereact/tooltip";
import React from "react";
import "./Stepper.css";

const Stepper = ({ milestones = [] }) => {
  return (
    <div
      className="stepper d-flex"
      style={{
        minWidth: milestones.length > 7 ? "1585px" : null,
        width: "100%",
        overflowX: "hidden",
        scrollBehavior: "smooth",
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
            <div className="m-0 step mb-1 d-flex justify-content-center align-items-center">
              <div
                style={{
                  backgroundColor: "#ACB8C4",
                  borderRadius: "50%",
                  width: "10.5px",
                  height: "10.5px",
                }}
              ></div>
            </div>
            <p className="m-0 " style={{ color: "#181E25" }}>
              {step.milestone.length < 15 ? (
                step.milestone
              ) : (
                <Tooltip
                  placement="topLeft"
                  zIndex={9999}
                  title={step.milestone}
                >
                  <span role="button">
                    {step.milestone.slice(0, 16).trim().split("").join("") +
                      "..."}
                  </span>
                </Tooltip>
              )}
            </p>
            <p className="m-0">{step.date}</p>
          </div>
        );
      })}
    </div>
  );
};

export default React.memo(Stepper);
