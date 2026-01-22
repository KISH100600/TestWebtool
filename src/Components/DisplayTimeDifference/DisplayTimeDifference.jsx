import React from "react";
import moment from "moment";
import { Tooltip } from "antd";

export const DisplayTimeDifference = ({ minDate, maxDate }) => {
  // Variable to store the result
  let dayDifference = "";

  if (minDate && maxDate) {
    // Convert to Date objects
    const actualDate = moment(minDate, "DD-MMM-YYYY");
    const estimatedDate = moment(maxDate, "DD-MMM-YYYY");

    // Calculate the time difference in milliseconds
    const timeDifference = estimatedDate - actualDate;

    // Convert milliseconds to days
    dayDifference = timeDifference / (1000 * 60 * 60 * 24);
  }

  const getArrivalMessage = () => {
    if (dayDifference === "") return null;
    if (dayDifference === 0) return { color: "#00c500" };
    if (dayDifference > 0) return { color: "red" };
    if (dayDifference < 0) return { color: "#00c500" };
  };
  const arrivalInfo = getArrivalMessage();
  const EtaTitle = () => {
    if (dayDifference === "") return null;
    if (dayDifference === 0)
      return (
        <div style={{ color: "#00c500", fontWeight: "bold" }}>On-time</div>
      );
    if (dayDifference > 0)
      return (
        <div style={{ color: "red", fontWeight: "bold" }}>
          Late By &nbsp;
          <span style={{ color: "red", fontWeight: "700" }}>
            (+{dayDifference} days)
          </span>
        </div>
      );
    if (dayDifference < 0)
      return (
        <div style={{ color: "#00c500", fontWeight: "bold" }}>
          Early By &nbsp;
          <span style={{ color: "#00c500", fontWeight: "700" }}>
            ({dayDifference} days)
          </span>
        </div>
      );
  };
  return (
    <div className="message">
      <span
        style={{
          color: arrivalInfo ? arrivalInfo.color : "",
          fontWeight: "500",
        }}
      >
        {arrivalInfo ? (
          <Tooltip
            styles={{ root: { zIndex: "9999" } }}
            placement="topLeft"
            title={
              <span>
                <div style={{ fontSize: "13px" }}>{EtaTitle()}</div>
                <div style={{ fontSize: "10px" }}>
                  Estimated : {minDate}
                  <br />
                  Actual : {maxDate}
                </div>
              </span>
            }
          >
            <span role="button">{maxDate}</span>
          </Tooltip>
        ) : (
          <> {maxDate || minDate || "-"}</>
        )}
      </span>
    </div>
  );
};
export default DisplayTimeDifference;
