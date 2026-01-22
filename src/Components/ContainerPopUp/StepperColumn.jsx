import React from "react";
import { TiTick } from "react-icons/ti";

const StepperColumn = ({ step = [] }) => {
  // Check if any COMPLETED header_text is preceded by an IN PROGRESS one
  // const modified = step.some(
  //   (s, index) =>
  //     s.milestone_status === "COMPLETED" &&
  //     step[index - 1]?.milestone_status === "IN PROGRESS"
  // );

  // Choose the filtered list based on the condition
  // const displaySteps = modified
  //   ? step.filter((s) => s.milestone_status === "COMPLETED")
  //   : step;

  return (
    <div
      className="stepper_column d-flex flex-column justify-content-between"
      style={{ maxWidth: "100%" }}
    >
      {step.map((step, i) => (
        <div className="d-flex flex-row step-item" key={i}>
          <div
            className={`me-5 ${
              step.milestone_status === "COMPLETED" ? "complete" : ""
            }`}
            style={{ zIndex: "1" }}
          >
            <div className="m-0 step">
              {step.milestone_status === "COMPLETED" ? (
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
              {step.header_text}
            </p>
            <p className="m-0">
              {step.description} {step.remarks_date}
            </p>
          </div>
        </div>
      ))}
    </div>
  );
};

export default React.memo(StepperColumn);
