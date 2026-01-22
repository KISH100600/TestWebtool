/* eslint-disable react-hooks/exhaustive-deps */
import { SearchOutlined } from "@ant-design/icons";
import { Row, Col, Input } from "antd";
import { CloseOutlined } from "@ant-design/icons";
import { useEffect, useRef, useState } from "react";
import { BsThreeDotsVertical } from "react-icons/bs";
import { IoCloseCircleSharp } from "react-icons/io5";
import { Button } from "primereact/button";
import { Tag } from "primereact/tag";
import { useSelector } from "react-redux";
import moment from "moment";

export const DisplayHeader = ({
  tableBodyData,
  handleChangeFilter,
  headersList,
}) => {
  // const [globalFilter, setGlobalFilter] = useState("");
  const [dsrpopoverVisible, setDsrPopoverVisible] = useState(false);
  const [selectfield, setSelectfield] = useState("");
  const { themeDetails } = useSelector((state) => state.Theme);

  return (
    <>
      {/* <Row
        justify="space-between"
        className="w-full pb-3"
        style={{ backgroundColor: "white" }}
      >
        <Col>
          <Input
            placeholder="Search Ref id , origin, destination... "
            prefix={<SearchOutlined style={{ color: "#94A2B2" }} />}
            style={{
              width: "368.13px",
              padding: "4px 11px",
              borderRadius: "4px",
            }}
            value={globalFilter}
            onChange={(e) => setGlobalFilter(e.target.value)}
          />
        </Col>
      </Row> */}
      <Row style={{ backgroundColor: "white" }} className="px-1 d-flex">
        <Col style={{ width: "100%" }}>
          {Object.keys(tableBodyData)?.some(
            (key) => tableBodyData[key]?.length > 0
          ) && (
            <div
              className="d-flex ps-2 justify-content-between"
              style={{
                // marginBottom: "9px",
                padding: "5px 0px",
                // marginTop: "-11px",
                minWidth: "100%",
              }}
            >
              {Object.keys(tableBodyData).map((item) => (
                <FilterTag
                  key={item}
                  field={item}
                  filterValues={tableBodyData[item]}
                  handleChangeFilter={handleChangeFilter}
                  dsrpopoverVisible={dsrpopoverVisible}
                  setDsrPopoverVisible={setDsrPopoverVisible}
                  selectfield={selectfield}
                  setSelectfield={setSelectfield}
                  headersList={headersList}
                />
              ))}
              {Object.keys(tableBodyData)?.some(
                (key) => tableBodyData[key]?.length > 0
              ) && (
                <Tag
                  style={{
                    backgroundColor: themeDetails.buttonColor,
                    marginRight: "10px",
                    position: "relative",
                    fontSize: "10px",
                    marginLeft: "auto",
                    cursor: "pointer",
                  }}
                  className="px-2 py-1"
                  rounded
                  onClick={() => handleChangeFilter("all", [])}
                >
                  <div>
                    Clear All
                    <span className="ms-2">
                      <CloseOutlined />
                    </span>
                  </div>
                </Tag>
              )}
            </div>
          )}
        </Col>
      </Row>
    </>
  );
};

const FilterTag = ({
  field,
  filterValues,
  handleChangeFilter,
  dsrpopoverVisible,
  setDsrPopoverVisible,
  setSelectfield,
  selectfield,
  headersList,
}) => {
  const popoverRef = useRef(null); // Reference for the popover
  const handleClick = (field) => {
    setSelectfield(field);
    setDsrPopoverVisible((prev) => !prev);
  };

  //Close the popover if clicked outside
  useEffect(() => {
    const handleOutsideClick = (event) => {
      if (popoverRef.current && !popoverRef.current.contains(event.target)) {
        setSelectfield("");
        setDsrPopoverVisible(false); // Close the popover if clicked outside
      }
    };

    // Attach event listener
    if (dsrpopoverVisible) {
      document.addEventListener("mousedown", handleOutsideClick);
    }

    // Cleanup the event listener when popover is closed or unmounted
    return () => {
      document.removeEventListener("mousedown", handleOutsideClick);
    };
  }, [dsrpopoverVisible]);

  const renderTags = (field, filterValues) => {
    return (
      <div
        ref={popoverRef}
        style={{
          position: "absolute",
          background: "white",
          zIndex: "1000",
          borderRadius: "8px",
          boxShadow: "0 0 10px 5px rgba(0, 0, 0, 0.2)",
          margin: "10px 0px",
        }}
      >
        <ul style={{ padding: "8px", margin: "0px" }}>
          {filterValues?.map((item, index) => {
            return (
              <li
                style={{
                  fontSize: "12px",
                  fontWeight: "700",
                  listStyle: "none",
                  color: "#000000c9",
                }}
                key={index + 1}
              >
                {!isNaN(Date.parse(item))
                  ? moment(item).format("DD-MMM-YYYY")
                  : item}
                <IoCloseCircleSharp
                  size={15}
                  style={{ marginBottom: 3 }}
                  onClick={() => {
                    handleDeleteValue(field, item);
                  }}
                />
              </li>
            );
          })}
        </ul>
      </div>
    );
  };

  const handleDeleteValue = (field, value) => {
    const newValues = filterValues.filter((item) => item !== value);
    handleChangeFilter(field, newValues);
  };
  const { themeDetails } = useSelector((state) => state.Theme);

  if (!Array?.isArray(filterValues)) {
    return "";
  }
  const renderedColumns = new Set();
  return (
    <>
      {filterValues?.map(() => {
        if (!renderedColumns?.has(field)) {
          renderedColumns?.add(field);
          return (
            <Tag
              key={field}
              style={{
                backgroundColor: themeDetails.buttonColor,
                marginRight: "10px",
                // position: "relative",
                fontSize: "10px",
              }}
              className="px-2 py-1"
              rounded
            >
              <div style={{ position: "relative" }}>
                {field
                  ? headersList.find((headerItem) => headerItem.key == field)
                      ?.label
                  : ""}
                &nbsp; : &nbsp;
                {filterValues?.length === 1 ? (
                  <span className="me-2">
                    {!isNaN(Date.parse(filterValues[0]))
                      ? moment(filterValues[0]).format("DD-MMM-YYYY")
                      : filterValues[0]}
                  </span>
                ) : (
                  <span>
                    {!isNaN(Date.parse(filterValues[0]))
                      ? moment(filterValues[0]).format("DD-MMM-YYYY")
                      : filterValues[0]}
                    &nbsp;
                    <Button
                      style={{
                        backgroundColor: themeDetails.buttonColor,
                        border: "none",
                      }}
                      variant="contained"
                      onClick={() => handleClick(field)}
                    >
                      <BsThreeDotsVertical
                        size={10}
                        style={{ marginBottom: "3px", marginLeft: "6px" }}
                      />
                    </Button>
                  </span>
                )}
                <span className="ms-2">
                  <CloseOutlined
                    onClick={() => {
                      handleChangeFilter(field, []);
                    }}
                  />
                </span>
              </div>
              {dsrpopoverVisible &&
                field === selectfield &&
                renderTags(field, filterValues)}
            </Tag>
          );
        }
        return "";
      })}
    </>
  );
};
