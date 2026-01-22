import { Tooltip } from "antd";
import moment from "moment";
import { MultiSelect } from "primereact/multiselect";
import React from "react";
import { useSelector } from "react-redux";
import { createGlobalStyle } from "styled-components";

export const MultiSelectGlobalStyles = createGlobalStyle`
  .p-checkbox.p-highlight .p-checkbox-box {
    background-color: ${(props) => props.themeColor} !important;
    border-color: ${(props) => props.themeColor} !important;
  }

  .p-checkbox-icon {
    color: white !important;
  }
`;

export const MultiSelectableFilter = React.memo(
  ({
    filterKey,
    options,
    value,
    headerText,
    additionalStyles = {},
    filterKeyChange,
    date,
  }) => {
    const { themeDetails } = useSelector((state) => state.Theme);

    const renderOption = (option) => {
      if (option.label) {
        if (option.label.toString()?.length <= 20) {
          return (
            <span style={{ cursor: "pointer" }}>
              {date ? moment(option.label).format("DD-MMM-YYYY") : option.label}
            </span>
          );
        } else {
          if (date) {
            return (
              <span style={{ cursor: "pointer" }}>
                {moment(option.label).format("DD-MMM-YYYY")}
              </span>
            );
          } else {
            const truncatedText = option.label?.slice(0, 20).trim() + "...";
            return (
              <Tooltip placement="topLeft" title={option.label}>
                <span>{truncatedText}</span>
              </Tooltip>
            );
          }
        }
      } else {
        return "-";
      }
    };
    const dynamicWidth = headerText?.length * 15 + "px";
    return (
      <>
        <MultiSelectGlobalStyles themeColor={themeDetails.buttonColor} />
        <MultiSelect
          className="custom-multi-select"
          value={value}
          options={options}
          filter
          style={{
            position: "absolute",
            opacity: "0",
            width: dynamicWidth,
            fontSize: "10px",
            ...additionalStyles,
            cursor: "pointer",
          }}
          showSelectAll
          onChange={(e) => filterKeyChange(filterKey, e.value)}
          // onFocus={() => setClicked(true)}
          // onBlur={() => setClicked(false)}
          display="chip"
          placeholder="Select"
          itemTemplate={renderOption}
          showClear={false}
          filterPlaceholder="Search"
        />
      </>
    );
  }
);
