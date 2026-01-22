import { Checkbox } from "antd";
import React, { useCallback, useState } from "react";
import { InputText } from "primereact/inputtext";
import { Button, Popover } from "@mui/material";
import { IoCloseCircleOutline } from "react-icons/io5";
import { FaRegSave } from "react-icons/fa";
import TruncateText from "../TruncateText/TruncateText";
import "./FilterableTable.css";
import { useSelector } from "react-redux";

const FilterColumns = ({
  headerColumns = [],
  changeDisplayColumns,
  sideBarOpen,
  setSideBarOpen,
  saveSideBarInfo,
  filterColumnEle,
  showSave,
}) => {
  const { themeDetails } = useSelector((state) => state.Theme);

  const [selectedColumns, setSelectedColumns] = useState(headerColumns);
  const [searchedColumns, setSearchedColumns] = useState("");
  const renderOption = (option) => {
    return <TruncateText text={option} length={20} />;
  };
  const onColChange = useCallback(
    (col, index, val) => {
      const filtedData = selectedColumns.map((item, i) => ({
        ...item,
        status: item.key == col.key ? val.target.checked : item.status,
      }));
      setSelectedColumns(filtedData);
      changeDisplayColumns(filtedData);
    },
    [changeDisplayColumns, selectedColumns]
  );

  const onToggleAllColumns = useCallback(
    (val) => {
      const filtedData = selectedColumns.map((item) => ({
        ...item,
        status: val.target.checked,
      }));
      setSelectedColumns(filtedData);
      changeDisplayColumns(filtedData);
    },
    [changeDisplayColumns, selectedColumns]
  );

  return (
    <Popover
      id={"filterColumnsPopOver"}
      open={sideBarOpen}
      anchorEl={filterColumnEle}
      onClose={() => setSideBarOpen(false)}
      anchorOrigin={{
        vertical: "center",
        horizontal: "right",
      }}
    >
      <div
        className="p-4"
        style={{
          width: "20vw",
          backgroundColor: "#fbfbfb",
          border: "1px solid #f0f0f0",
          zIndex: 99,
          position: "relative",
        }}
      >
        <div style={{ maxHeight: "55vh", overflow: "auto" }}>
          <div
            className="d-flex p-1"
            style={{
              marginBottom: ".5rem",
              position: "sticky",
              top: 0,
              background: "white",
              width: "100%",
              zIndex: 98,
            }}
          >
            <div
              className="field-checkbox me-2"
              style={{ display: "flex", alignItems: "center" }}
            >
              <Checkbox
                inputId="select-all"
                className="custom-checkbox"
                checked={!selectedColumns.some((item) => !item.status)}
                onChange={onToggleAllColumns}
              />
            </div>
            <InputText
              value={searchedColumns}
              onChange={(val) => setSearchedColumns(val.target.value)}
              placeholder="Search..."
              style={{
                width: "100%",
                border: "none",
                outline: "none",
                borderBottom: "2px solid black",
                borderRadius: "1px",
                background: "none",
                letterSpacing: ".05em",
              }}
            />
          </div>

          {/* Checkbox for Columns */}
          <div style={{ marginBottom: ".2rem" }}>
            {selectedColumns
              .filter((item) =>
                item.label
                  .toLowerCase()
                  .includes(searchedColumns.toLocaleLowerCase())
              )
              .map((col, index) => (
                <div
                  key={index}
                  className="field-checkbox p-1"
                  style={{ display: "flex", alignItems: "center" }}
                >
                  <Checkbox
                    inputId={`col-${index}`}
                    value={col.status}
                    onChange={(val) => onColChange(col, index, val)}
                    checked={col.status}
                    className="custom-checkbox"
                    style={{
                      margin: "0px 10px 0px 0px",
                    }}
                  />
                  <label
                    style={{
                      fontSize: "13px",
                      fontFamily: "Roboto",
                      fontWeight: "400",
                      lineHeight: "1.5",
                      letterSpacing: ".05rem",
                    }}
                    htmlFor={`col-${index}`}
                  >
                    {renderOption(col.label)}
                  </label>
                </div>
              ))}
          </div>
        </div>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-around",
            marginTop: "1vh",
          }}
        >
          <IoCloseCircleOutline
            style={{
              // top: "1vh",
              // right: "1vh",
              cursor: "pointer",
              position: "absolute",
              top: "0px",
              right: "5px",
            }}
            size={25}
            onClick={() => setSideBarOpen(false)}
          />

          {showSave && (
            <Button
              style={{
                display: "flex",
                alignItems: "center",
                cursor: "pointer",
                textTransform: "none",
                background: themeDetails.buttonColor,
              }}
              variant={"contained"}
              size={"small"}
              onClick={saveSideBarInfo}
            >
              <FaRegSave
                style={{
                  top: "1vh",
                  right: "1vh",
                }}
                size={15}
              />
              &nbsp;Save
            </Button>
          )}
        </div>
      </div>
    </Popover>
  );
};
export default React.memo(FilterColumns);
