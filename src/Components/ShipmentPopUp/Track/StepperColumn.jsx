import React from "react";
import { TiTick } from "react-icons/ti";

const StepperColumn = ({ step = [] }) => {
  // “modified” → true when a COMPLETED item is immediately after an IN PROGRESS one
  const modified = step.some(
    (s, i) =>
      s.milestone_status === "COMPLETED" &&
      step[i - 1]?.milestone_status === "IN PROGRESS"
  );

  const displaySteps = modified
    ? step.filter((s) => s.milestone_status === "COMPLETED")
    : step;

  return (
    <div
      className="stepper_column d-flex flex-column justify-content-between"
      style={{ maxWidth: 1400 }}
    >
      {displaySteps.map(
        ({ milestone_status, header_text, description, remarks_date }, i) => (
          <div key={i} className="d-flex flex-row step-item">
            <div
              className={`me-3 ${
                milestone_status === "COMPLETED" ? "complete" : ""
              }`}
              style={{ zIndex: 1 }}
            >
              {milestone_status === "COMPLETED" ? (
                <TiTick size={20} color="white" />
              ) : (
                <span
                  style={{
                    backgroundColor: "#ACB8C4",
                    borderRadius: "50%",
                    width: 10,
                    height: 10,
                    display: "block",
                  }}
                />
              )}
            </div>

            <div className="step_body">
              <p className="m-0" style={{ color: "#181E25" }}>
                {header_text}
              </p>
              <p className="m-0">
                {description} {remarks_date}
              </p>
            </div>
          </div>
        )
      )}
    </div>
  );
};

export default StepperColumn;
