import React from "react";
import { TiTick } from "react-icons/ti";
import { GoLocation } from "react-icons/go";
import { Tooltip } from "antd";
import moment from "moment";
import TruncateText from "../TruncateText/TruncateText";
import TransportIcon from "./TransportIcon";
import { FaCircle } from "react-icons/fa";
import { Grid } from "@mui/material";

const StepperColumnContainer = ({ step = [] }) => {
  const getDelayStatus = (estDateRaw, actDateRaw) => {
    const hasEst = estDateRaw && estDateRaw !== "null";
    const hasAct = actDateRaw && actDateRaw !== "null";

    const est = hasEst ? moment(estDateRaw).format("DD-MMM-YY") : "--";
    const act = hasAct ? moment(actDateRaw).format("DD-MMM-YY") : "--";

    let delay = null;

    if (hasEst && hasAct) {
      const diff = moment(act).diff(est, "d");
      // const diff = Math.floor((actDate - estDate) / (1000 * 3600 * 24));
      if (diff === 0) {
        delay = { text: "On-Time", color: "rgb(0, 197, 0)", days: 0 };
      } else if (diff > 0) {
        delay = { text: `+${diff} Days Delay`, color: "red", days: diff };
      } else if (diff < 0) {
        delay = {
          text: `${diff} Days Early`,
          color: "rgb(0, 197, 0)",
          days: diff,
        };
      }
    } else {
      delay = {
        text: "",
        color: "#6c757d",
        single: true,
      };
    }

    return (
      <Tooltip
        title={
          <div>
            {delay && !delay.single ? (
              <div
                style={{ fontSize: 13, fontWeight: "bold", color: delay.color }}
              >
                {delay.days === 0
                  ? "On-Time"
                  : delay.days < 0
                  ? `Early (${delay.days} days)`
                  : `Late (+${delay.days} days)`}
              </div>
            ) : (
              <div style={{ fontSize: 13, color: "#6c757d" }}>Partial Info</div>
            )}
            <div style={{ fontSize: 11, color: "white" }}>
              Estimated: {est}
              <br />
              Actual: {act}
            </div>
          </div>
        }
        placement="topLeft"
        styles={{ root: { zIndex: "9999" } }}
      >
        <p
          className="m-0 d-flex align-items-center gap-1"
          style={{
            color: delay?.color || "#6c757d",
            cursor: "pointer",
          }}
        >
          {delay ? delay.text : "--"}
        </p>
      </Tooltip>
    );
  };

  return (
    <div
      className="stepper_column d-flex flex-column justify-content-between"
      style={{ maxWidth: "100%" }}
    >
      {step.map((step, i) => {
        const estRaw = step.estimatedTime;
        const actRaw = step.actualTime;

        const est =
          estRaw && estRaw != "null"
            ? moment(estRaw).format("DD-MMM-YY")
            : actRaw
            ? moment(actRaw).format("DD-MMM-YY")
            : "--";

        const act =
          actRaw && actRaw != "null"
            ? moment(actRaw).format("DD-MMM-YY")
            : "--";

        return (
          <div
            className="d-flex flex-row step-item"
            style={{ maxWidth: "100%" }}
            key={i}
          >
            <div className="me-3" style={{ zIndex: 1 }}>
              {step.actualTime ? (
                <div
                  className="m-0 step"
                  style={{
                    backgroundColor: "#14712fa6",
                    borderRadius: "50%",
                    width: 25,
                    height: 25,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  <TiTick size={16} color="white" />
                </div>
              ) : (
                <div
                  className="m-0 step"
                  style={{
                    borderRadius: "50%",
                    width: 25,
                    height: 25,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  <FaCircle size={10} color="grey" />
                </div>
              )}
            </div>

            <div
              className="step_body d-flex flex-column"
              style={{ width: "100%" }}
            >
              <div className="d-flex justify-content-between">
                <div style={{ width: "50%" }}>
                  <p
                    className="m-0"
                    style={{ color: "#181E2", fontWeight: "600" }}
                  >
                    {step.eventName}
                  </p>
                  <p
                    className="m-0"
                    style={{ color: "#676767", fontWeight: "400" }}
                  >
                    <span>Est: {est || "--"}</span>
                    &nbsp; &nbsp; &nbsp;
                    <span>Act: {act || "--"}</span>
                  </p>
                </div>

                {/* <div
                  style={{
                    width: "50%",
                    display: "flex",
                    alignItems: "center",
                  }}
                >
                  <div>
                    <p className="m-0 d-flex align-items-center">
                    </p>
                    {getDelayStatus(estRaw, actRaw)}
                  </div> */}
                <Grid container sx={{ width: "50%" }}>
                  <Grid size={0.8}>
                    <TransportIcon mode={step.transportMode} />
                  </Grid>

                  <Grid size={4} container>
                    <Grid size={1.5}>
                      <GoLocation size={15} />
                    </Grid>
                    <Grid size={10}>
                      <TruncateText length={20} text={step.location || "--"} />
                    </Grid>
                  </Grid>
                  <Grid size={4}>
                    {getDelayStatus(estRaw == "null" ? actRaw : estRaw, actRaw)}
                  </Grid>
                </Grid>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default React.memo(StepperColumnContainer);
