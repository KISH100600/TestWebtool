import React from "react";
import "./FilterableTable.css";
import { Button, Typography } from "@mui/material";
import CountryFlag from "../Core-Components/CountryFlag";
import {
  DisplayArrivalTimeDifference,
  DisplayDepartureTimeDifference,
} from "./DisplayTimeDifference";
import moment from "moment";
import styled from "styled-components";
import TruncateText from "../TruncateText/TruncateText";
import { useSelector } from "react-redux";

const StyledButton = styled(Button)`
  background-color: ${(props) => props.$buttonColor} !important;
  &:hover {
    background-color: ${(props) => props.$buttonColor} !important;
  }
`;
const DisplayRow = React.memo(
  ({
    rowData,
    headerKeyData,
    headerInfo,
    displayModal,
    customAction,
    customActionTemplate,
    showAccordion,
  }) => {
    const { themeDetails } = useSelector((state) => state.Theme);

    const isActionColumn = headerKeyData === "action";
    const value = rowData[headerKeyData];
    const hasCountry = headerInfo["country"];
    const showDateDifference = headerInfo["dateDifference"];
    const compareDate = rowData[headerInfo["compareDateField"]];
    const showBatch = headerInfo["batch"];
    const isDeparture = headerInfo["departure"];
    const isDate = headerInfo["date"];
    const isAccordionButton = headerInfo["accordionKey"];

    if (isActionColumn && !customAction) {
      return (
        <div
          style={{
            width: "100%",
            display: "flex",
            justifyContent: "center",
          }}
        >
          <StyledButton
            variant="contained"
            $buttonColor={themeDetails.buttonColor}
            size="small"
            sx={{ padding: 0, textTransform: "none" }}
            onClick={() => displayModal(rowData)}
          >
            More
          </StyledButton>
        </div>
      );
    }
    if (isActionColumn && customAction) {
      return customActionTemplate(rowData);
    }

    return (
      <div
        key={headerKeyData}
        style={{
          textAlign: "start",
          display: "flex",
          alignItems: "center",
          justifyContent: "start",
        }}
      >
        <div className="rowText d-flex align-items-center ">
          {hasCountry && (
            <>
              <CountryFlag
                countryCode={rowData[headerInfo["countryCodeKey"]]}
              />
              &nbsp;&nbsp;
            </>
          )}
          {showDateDifference ? (
            isDeparture ? (
              <DisplayDepartureTimeDifference
                minDate={value}
                maxDate={compareDate}
                rowData={rowData}
              />
            ) : (
              <DisplayArrivalTimeDifference
                minDate={value}
                maxDate={compareDate}
                rowData={rowData}
              />
            )
          ) : showBatch ? (
            <span className="booked-cell">{value || "-"}</span>
          ) : isDate && value ? (
            moment(value).format("DD-MMM-YY")
          ) : isAccordionButton ? (
            <Typography
              variant="body2"
              onClick={() => showAccordion()}
              sx={{
                cursor: "pointer",
                textDecoration: "underline",
                fontWeight: "bold",
              }}
            >
              {value}
            </Typography>
          ) : (
            <TruncateText text={value} /> || "-"
          )}
        </div>
      </div>
    );
  }
);
export default DisplayRow;
