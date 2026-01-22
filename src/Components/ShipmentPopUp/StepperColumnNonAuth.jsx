import React from "react";
import { TiTick } from "react-icons/ti";

import { hidableEventCodes } from "../../Configs/App.config";

const StepperColumnNonAuth = ({ step = [] }) => {
  return (
    <div
      className="stepper_column d-flex flex-column justify-content-between"
      style={{ maxWidth: "100%" }}
    >
      {step
        .filter((item) => !hidableEventCodes.includes(item.eventCode))
        .toSorted((a, b) => a.id - b.id)
        .map((step, i) => {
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
                </p>
                <p className="m-0">{step.description}</p>
              </div>
            </div>
          );
        })}
    </div>
  );
};

export default React.memo(StepperColumnNonAuth);
