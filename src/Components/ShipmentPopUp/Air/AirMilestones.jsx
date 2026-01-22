import React from "react";
import { TiTick } from "react-icons/ti";
import { GoLocation } from "react-icons/go";
import { Tooltip } from "antd";
import moment from "moment";
import TruncateText from "../../TruncateText/TruncateText";
import TransportIcon from "../TransportIcon";
import { FaCircle } from "react-icons/fa";
import {
  Accordion,
  AccordionDetails,
  AccordionSummary,
  Grid,
  Typography,
} from "@mui/material";
import { PiAirplaneTakeoffLight } from "react-icons/pi";
import { PiAirplaneLandingLight } from "react-icons/pi";
import { PiAirplaneLight } from "react-icons/pi";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import "./AirMilestones.css";
import { useSelector } from "react-redux";

const AirMilestones = ({ step = [], airDetails }) => {
  const DelayStatus = ({ estDate, actDate, estArrDate }) => {
    const hasEst = estDate;
    const hasAct = actDate;

    if (hasAct && hasEst) {
      const daylay = moment(moment(actDate, "ddd MMM DD HH:mm:ss Z YYYY")).diff(
        moment(estDate, "ddd MMM DD HH:mm:ss Z YYYY"),
        "m"
      );
      let statusColor = "";
      let statusText = "";
      if (daylay > 0) {
        statusColor = "red";
        statusText = "Delay";
      } else if (daylay < 0) {
        statusColor = "rgb(0, 197, 0)";
        statusText = "Ahead";
      } else if (daylay === 0) {
        statusColor = "rgb(0, 197, 0)";
        statusText = "On Time";
      }
      return (
        <p
          className="m-0"
          style={{
            color: statusColor,
            fontWeight: "600",
            display: "flex",
          }}
        >
          Arrival Status:
          <Tooltip
            styles={{ root: { zIndex: "9999" } }}
            placement="topLeft"
            title={
              <span>
                <div
                  style={{
                    fontSize: "13px",
                    fontWeight: "800",
                    color: statusColor,
                  }}
                >
                  {statusText}
                </div>
                <div style={{ fontSize: "10px" }}>
                  Estimated: {getDateTime(estArrDate)}
                  <br />
                  Actual: {getDateTime(actDate)}
                </div>
              </span>
            }
          >
            <span role="button" style={{ marginLeft: "5px" }}>
              {daylay === 0
                ? "On-time"
                : `${daylay > 0 ? "Delay" : "Ahead"} ${
                    estDate > actDate
                      ? getDuration(estDate, actDate)
                      : getDuration(actDate, estDate)
                  }`}
            </span>
          </Tooltip>
        </p>
      );
    } else {
      return (
        <p
          className="m-0"
          style={{
            fontWeight: "600",
            display: "flex",
          }}
        >
          Arrival Status: -
        </p>
      );
    }
  };
  const DisplaySkdDetails = ({ mainText, subText }) => {
    return (
      <Grid container>
        <Grid size={1.5}>
          <p className="m-0">{mainText}</p>
        </Grid>
        <Grid size={10.5}>
          <p className="m-0" style={{ color: "#676767", fontWeight: "400" }}>
            {subText}
          </p>
        </Grid>
      </Grid>
    );
  };
  const getDateTime = (dateTime) => {
    return dateTime
      ? moment(dateTime, "ddd MMM DD HH:mm:ss Z YYYY").format(
          "YYYY-MM-DD hh:mm"
        )
      : "--";
  };
  const { themeDetails } = useSelector((state) => state.Theme);

  const getDuration = (startTime, endTime) => {
    const start = moment(startTime, "ddd MMM DD HH:mm:ss Z YYYY");
    const end = moment(endTime, "ddd MMM DD HH:mm:ss Z YYYY");

    const diff = Math.abs(end.diff(start)); // Ensure positive diff
    const duration = moment.duration(diff);

    const hours = Math.floor(duration.asHours());
    const minutes = duration.minutes();

    return `${hours}h ${minutes}m`;
  };

  return (
    <div
      className="stepper_column d-flex flex-column justify-content-between"
      style={{ maxWidth: "100%" }}
    >
      <div
        className="d-flex flex-row step-item"
        style={{ maxWidth: "100%" }}
        key={"airshipmain1"}
      >
        <div className="me-3" style={{ zIndex: 1 }}>
          {airDetails.rcsTs ? (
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

        <div className="step_body d-flex flex-column" style={{ width: "100%" }}>
          <div className="d-flex justify-content-between">
            <div style={{ width: "50%" }}>
              <p className="m-0" style={{ color: "#181E2", fontWeight: "600" }}>
                Origin - {airDetails["orgIata"]}
              </p>
              <p
                className="m-0"
                style={{ color: "#676767", fontWeight: "400" }}
              >
                <span>
                  RCF: &nbsp;
                  {getDateTime(airDetails.rcsTs)}
                </span>
              </p>
            </div>
          </div>
        </div>
      </div>

      {step.map((step, i) => {
        return (
          <div
            className="d-flex flex-row step-item"
            style={{ maxWidth: "100%" }}
            key={i}
          >
            <div className="me-3" style={{ zIndex: 1 }}>
              {step.actArrivalTs ? (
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
            <Accordion
              key={i}
              sx={{
                width: "100%",
                marginBottom: 1,
                border: "1px solid rgb(0, 197, 0)",
                borderRadius: "5px",
              }}
            >
              <AccordionSummary
                expandIcon={<ExpandMoreIcon />}
                aria-controls={`panel${i}-content`}
                id={`panel${i}-header`}
              >
                <p
                  className="m-0"
                  style={{ color: "#181E2", fontWeight: "600" }}
                >
                  {step.depIata} - {step.arrIata}
                </p>
              </AccordionSummary>
              <AccordionDetails>
                <div
                  className="step_body d-flex flex-column"
                  style={{
                    width: "100%",
                    // margin: "2px",
                    // padding: "1vw",
                  }}
                >
                  {/* <Grid container sx={{ width: "50%" }}>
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
                </Grid> */}

                  <Grid container size={12}>
                    <Grid size={3}></Grid>
                    <Grid size={3} sx={{ display: "flex" }}>
                      <PiAirplaneTakeoffLight size={20} />
                      <p
                        className="m-0"
                        style={{
                          fontWeight: "bold",
                          color: themeDetails.primaryBackgroundColor,
                        }}
                      >
                        &nbsp;Departure - {airDetails["orgIata"]}(UTC)
                      </p>
                    </Grid>
                    <Grid size={3} sx={{ display: "flex" }}>
                      <PiAirplaneLandingLight size={20} />
                      <p
                        className="m-0"
                        style={{
                          fontWeight: "bold",
                          color: themeDetails.primaryBackgroundColor,
                        }}
                      >
                        &nbsp; Arrival - {airDetails["dstIata"]}(UTC)
                      </p>
                    </Grid>
                    <Grid size={3} sx={{ display: "flex" }}>
                      <PiAirplaneLight
                        size={20}
                        style={{ transform: "rotate(90deg)" }}
                      />

                      <p
                        className="m-0"
                        style={{
                          fontWeight: "bold",
                          color: themeDetails.primaryBackgroundColor,
                        }}
                      >
                        &nbsp; {step["flightNo"]}
                      </p>
                    </Grid>
                  </Grid>
                  <Grid container size={12}>
                    <Grid size={3}>
                      <DisplaySkdDetails mainText={"BKD"} subText={""} />
                    </Grid>
                    <Grid size={3}>
                      <DisplaySkdDetails
                        mainText={"SKD"}
                        subText={getDateTime(step["skdDepartureTs"])}
                      />
                    </Grid>
                    <Grid size={3}>
                      <DisplaySkdDetails
                        mainText={"SKD"}
                        subText={getDateTime(step["skdArrivalTs"])}
                      />
                    </Grid>
                    <Grid size={3}>
                      <p
                        className="m-0"
                        style={{
                          color: themeDetails.primaryBackgroundColor,
                          fontWeight: "600",
                          display: "flex",
                        }}
                      >
                        Duration{" "}
                        {step["skdDepartureTs"] && step["skdArrivalTs"]
                          ? getDuration(
                              step["skdDepartureTs"],
                              step["skdArrivalTs"]
                            )
                          : "--"}
                      </p>
                    </Grid>
                  </Grid>
                  <Grid container size={12}>
                    <Grid size={3}>
                      <DisplaySkdDetails mainText={"RCS"} subText={""} />
                    </Grid>
                    <Grid size={3}>
                      <DisplaySkdDetails
                        mainText={"EST"}
                        subText={getDateTime(step["estDepartureTs"])}
                      />
                    </Grid>
                    <Grid size={3}>
                      <DisplaySkdDetails
                        mainText={"EST"}
                        subText={getDateTime(step["estArrivalTs"])}
                      />
                    </Grid>
                    <Grid size={3}>
                      <DelayStatus
                        estDate={step["skdArrivalTs"]}
                        actDate={step["actArrivalTs"]}
                        estArrDate={step["skdArrivalTs"]}
                      />
                    </Grid>
                  </Grid>
                  <Grid container size={12}>
                    <Grid size={3}>
                      <DisplaySkdDetails mainText={"MAN"} subText={""} />
                    </Grid>
                    <Grid size={3}>
                      <DisplaySkdDetails
                        mainText={"ACT"}
                        subText={getDateTime(step["actDepartureTs"])}
                      />
                    </Grid>
                    <Grid size={3}>
                      <DisplaySkdDetails
                        mainText={"ACT"}
                        subText={getDateTime(step["actArrivalTs"])}
                      />
                    </Grid>
                    <Grid size={3}>
                      <p
                        className="m-0"
                        style={{
                          color: themeDetails.primaryBackgroundColor,
                          fontWeight: "600",
                          display: "flex",
                        }}
                      >
                        {`Weight ${step["mawbFlightWeight"]} KGM, and Peices ${step["mawbFlightPieces"]}`}
                      </p>
                    </Grid>
                  </Grid>
                </div>
              </AccordionDetails>
            </Accordion>
          </div>
        );
      })}
      <div
        className="d-flex flex-row step-item"
        style={{ maxWidth: "100%" }}
        key={"airshipmain1"}
      >
        <div className="me-3" style={{ zIndex: 1 }}>
          {airDetails.dlvTs ? (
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

        <div className="step_body d-flex flex-column" style={{ width: "100%" }}>
          <div className="d-flex justify-content-between">
            <div style={{ width: "50%" }}>
              <p className="m-0" style={{ color: "#181E2", fontWeight: "600" }}>
                Destination - {airDetails["dstIata"]}
              </p>
              <p
                className="m-0"
                style={{ color: "#676767", fontWeight: "400" }}
              >
                <span>
                  DLV: &nbsp;
                  {getDateTime(airDetails.dlvTs)}
                </span>
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default React.memo(AirMilestones);
