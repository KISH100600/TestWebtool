import { useState, useEffect, useRef } from "react";
import { Button } from "antd";
import { Button as Btn } from "primereact/button";
// import Pagination from "../Core-Components/Pagination";
import ExpandLessIcon from "@mui/icons-material/ExpandLess";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import { IconButton } from "@mui/material";
import { MultiSelect } from "primereact/multiselect";
import { Tooltip } from "antd";
import CreateNewBooking from "./Modal/CreateNewBooking";
import BookingSuccess from "./Modal/BookingScs";
import { DataTable } from "primereact/datatable";
import { Column } from "primereact/column";
import { Tag } from "primereact/tag";
import "../Dashboard/ShipmentHistory/ShipmentHistory.css";
import { CloseOutlined } from "@ant-design/icons";
import { useDispatch, useSelector } from "react-redux";
import { IoCloseCircleSharp } from "react-icons/io5";
import { BsThreeDotsVertical } from "react-icons/bs";

const Qbooking = () => {
  const { themeDetails } = useSelector((state) => state.Theme);

  // const dataq = datas?.map((data) => data);
  const dataq = useSelector(
    (state) => state.QuickBooking?.Quick?.result?.content
  );
  const [selectfield, setselectfield] = useState("");
  const [popoverVisible, setPopoverVisible] = useState(false);
  const dispatch = useDispatch();
  const [selectedRows, setSelectedRows] = useState(false);
  const [filteredData, setFilteredData] = useState(dataq && dataq);
  // const [currentPage, setCurrentPage] = useState(1);
  const [bookingSuccessMdl, setBookingSuccessMdl] = useState(false);
  const [newBooking, setNewBooking] = useState(false);
  const [sortConfig, setSortConfig] = useState({ key: "", direction: "" });
  // const itemsPerPage = 10;
  const [clicked, setClicked] = useState(false);
  const [data, setData] = useState(filteredData);
  // const [selectedRowIds, setSelectedRowIds] = useState(new Set());
  const [tblFilter, setTblFilter] = useState({
    mode: [],
    shipper: [],
    consignee: [],
    POL: [],
    POD: [],
    commodity: [],
  });
  useEffect(() => {
    const filterDataTable = dataq?.filter((filteredItem) =>
      Object.keys(tblFilter).every(
        (key) =>
          tblFilter[key]?.length === 0 ||
          tblFilter[key]?.includes(filteredItem[key])
      )
    );
    setFilteredData(filterDataTable);
    // setCurrentPage(1);
  }, [tblFilter, dataq]);

  const getUniqueOptions = (array, key) => {
    if (!Array.isArray(array) || !array?.length) {
      return [];
    }
    return Array?.from(new Set(array.map((data) => data[key]))).map(
      (value, index) => ({
        label: value,
        value,
        key: index,
      })
    );
  };

  useEffect(() => {
    if (clicked) {
      setData(filteredData);
    }
  }, [clicked]);

  const noData = () => {
    return (
      <div
        className="no-options "
        style={{ alignSelf: "center", height: "263px" }}
      >
        No Data Found
      </div>
    );
  };

  // const handleCheckboxChange = (rowData) => {
  //   setSelectedRows(true);
  // };

  // const isRowSelected = (rowData) => {
  //   const uniqueId = `${currentPage}-${rowData.id}`;
  //   return selectedRowIds.has(uniqueId);
  // };

  // const startIndex = (currentPage - 1) * itemsPerPage;
  // const endIndex = startIndex + itemsPerPage;

  // Extract the data for the current page
  // const currentPageData = filteredData?.slice(startIndex, endIndex);

  // sort data
  const sort = (col) => {
    const handleSort = (key) => {
      let direction = "asc";
      if (sortConfig.key === key && sortConfig.direction === "asc") {
        direction = "desc";
      }
      setSortConfig({ key, direction });
      const sortedData = [...filteredData].sort((a, b) => {
        const valA = a[key];
        const valB = b[key];
        if (!isNaN(valA) && !isNaN(valB)) {
          return direction === "asc" ? valA - valB : valB - valA;
        }
        return direction === "asc"
          ? valA.localeCompare(valB)
          : valB.localeCompare(valA);
      });
      setFilteredData(sortedData);
    };
    return (
      <div className="d-flex sorticon" style={{ flexDirection: "column" }}>
        <IconButton
          onClick={() => handleSort(col)}
          className="p-0"
          // style={{ color: "white" }}
        >
          <ExpandLessIcon className="sortup" />
        </IconButton>
        <IconButton
          onClick={() => handleSort(col)}
          className="p-0"
          // style={{ color: "white" }}
        >
          <ExpandMoreIcon className="sortdown" />
        </IconButton>
      </div>
    );
  };
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);
  const handleChangeFilter = (field, filterValues) => {
    if (field === "all") {
      setTblFilter({
        mode: [],
        shipper: [],
        consignee: [],
        POL: [],
        POD: [],
        commodity: [],
      });
    } else {
      setTblFilter((prevFilters) => ({
        ...prevFilters,
        [field]: filterValues,
      }));
    }
  };
  function MultiSelectFilter(filterKey, options, value, additionalStyles) {
    const renderOption = (option) => {
      if (option.label.length <= 14) {
        return <span>{option.label}</span>;
      } else {
        const truncatedText = option.label?.slice(0, 14).trim() + "..";
        return (
          <Tooltip placement="topLeft" title={option.label}>
            <span role="button">{truncatedText}</span>
          </Tooltip>
        );
      }
    };

    return (
      <MultiSelect
        className="custom-multi-select"
        value={value}
        options={options}
        filter
        style={{
          position: "absolute",
          opacity: "0",
          width: "150px",
          fontSize: "10px",
          ...additionalStyles,
        }}
        showSelectAll={false}
        onChange={(e) => handleChangeFilter(filterKey, e.value)}
        onFocus={() => setClicked(true)}
        onBlur={() => setClicked(false)}
        display="chip"
        placeholder="Select"
        itemTemplate={renderOption}
        filterPlaceholder="Search"
      />
    );
  }
  const tableHeaders = [
    { label: "Mode", key: "Mode" },
    { label: "Shipper", key: "Shipper" },
    { label: "Consignee", key: "Consignee" },
    { label: "POL", key: "POL" },
    { label: "POD", key: "POD" },
    { label: "Commodity", key: "Commodity" },
  ];
  const renderTruncatedText = (text, length = 12) => {
    if (text?.length <= length) {
      return text;
    } else {
      const truncatedText = text?.slice(0, length)?.trim() + "..";
      return (
        <Tooltip title={text}>
          <span>{truncatedText}</span>
        </Tooltip>
      );
    }
  };
  const FilterTag = ({ field, filterValues, handleChangeFilter }) => {
    const popoverRef = useRef(null); // Reference for the popover
    const handleClick = (field) => {
      setselectfield(field);
      setPopoverVisible((prev) => !prev);
    };
    // Close the popover if clicked outside
    useEffect(() => {
      const handleOutsideClick = (event) => {
        if (popoverRef.current && !popoverRef.current.contains(event.target)) {
          setselectfield("");
          setPopoverVisible(false); // Close the popover if clicked outside
        }
      };

      // Attach event listener
      if (popoverVisible) {
        document.addEventListener("mousedown", handleOutsideClick);
      }

      // Cleanup the event listener when popover is closed or unmounted
      return () => {
        document.removeEventListener("mousedown", handleOutsideClick);
      };
    }, [popoverVisible]);
    const renderTags = (field, filterValues) => {
      return (
        <div
          ref={popoverRef}
          style={{
            position: "absolute",
            top: "0",
            width: "100%",
            background: "white",
            zIndex: "10",
            borderRadius: "8px",
            boxShadow: "0 0 10px 5px rgba(0, 0, 0, 0.2)",
            margin: "25px 0px",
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
                  key={index}
                >
                  {renderTruncatedText(item)}
                  <IoCloseCircleSharp
                    role="button"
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
    if (!Array.isArray(filterValues)) {
      return null;
    }
    const renderedColumns = new Set();
    return (
      <>
        {filterValues.map((option) => {
          if (!renderedColumns.has(field)) {
            renderedColumns.add(field);
            return (
              <Tag
                key={field}
                style={{
                  backgroundColor: themeDetails.primaryBackgroundColor,
                  marginRight: "10px",
                  position: "relative",
                  fontSize: "10px",
                }}
                className="px-2 py-1"
                rounded
              >
                <div style={{ position: "relative" }}>
                  {field === "Mode" ? "Mode" : ""}
                  {field === "Shipper" ? "Shipper" : ""}
                  {field === "Consignee" ? "Consignee" : ""}
                  {field === "POL" ? "POL" : ""}
                  {field === "POD" ? "POD" : ""}
                  {field === "Commodity" ? "Commodity" : ""}
                  &nbsp; :
                  {filterValues?.length === 1 ? (
                    <span className="me-2">
                      {renderTruncatedText(filterValues[0])}
                    </span>
                  ) : (
                    <span>
                      {filterValues[0]}&nbsp;
                      <Btn
                        style={{
                          backgroundColor: themeDetails.primaryBackgroundColor,
                          border: "none",
                        }}
                        variant="contained"
                        onClick={() => handleClick(field)}
                      >
                        <BsThreeDotsVertical
                          size={10}
                          style={{ marginBottom: "3px", marginLeft: "6px" }}
                        />
                      </Btn>
                      {popoverVisible &&
                        field === selectfield &&
                        renderTags(field, filterValues)}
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
              </Tag>
            );
          }
          return null;
        })}
      </>
    );
  };
  // const handleMultiSelectChange = (e, key) => {
  //   const selectedValues = e.value;
  //   setTblFilter((prev) => ({ ...prev, [key]: selectedValues }));

  //   // Filtering data based on the selected values
  //   const filteredData = data.filter((item) =>
  //     selectedValues.includes(item[key])
  //   );
  //   setFilteredData(filteredData);
  // };

  return (
    <div
      style={{ backgroundColor: "#F8FAFC", Width: "100%", minWidth: "1255px" }}
      className="mx-auto"
    >
      <div
        style={{
          backgroundColor: "white",
        }}
        className="pt-1"
      >
        <div>
          {Object.keys(tblFilter)?.some(
            (key) => tblFilter[key]?.length > 0
          ) && (
            <div
              className="d-flex ps-2 justify-content-between "
              style={{
                // backgroundColor: "#F8FAFC",
                // // marginBottom: "7px",
                // padding: "10px 0px",
                // marginTop: "-30px",
                // minWidth: "1214px",
                marginBottom: "9px",
                padding: "5px 0px",
                marginTop: "-11px",
              }}
            >
              {Object.entries(tblFilter).map(([field, filterValues]) => (
                <FilterTag
                  key={field}
                  field={field}
                  filterValues={filterValues}
                  handleChangeFilter={handleChangeFilter}
                />
              ))}
              {Object.keys(tblFilter)?.some(
                (key) => tblFilter[key]?.length > 0
              ) && (
                <Tag
                  style={{
                    backgroundColor: themeDetails.primaryBackgroundColor,
                    marginRight: "10px",
                    position: "relative",
                    fontSize: "10px",
                    marginLeft: "auto",
                  }}
                  className="px-2 py-1"
                  rounded
                >
                  <div>
                    Clear All
                    <span className="ms-2">
                      <CloseOutlined
                        onClick={() => handleChangeFilter("all", [])}
                      />
                    </span>
                  </div>
                </Tag>
              )}
            </div>
          )}
        </div>
        <div className="">
          <div
          // style={{ height: "300px", overflowY: "auto" }}
          // className="quickTbl"
          >
            <DataTable
              value={filteredData}
              selection={selectedRows}
              selectionMode="single"
              className="quickTbl"
              scrollable
              scrollHeight="320px"
              emptyMessage={noData()}
            >
              <Column
                header="Select"
                headerClassName="quickHeader"
                style={{ width: "80px", paddingLeft: "60px" }}
                body={(rowData, options) => (
                  <div>
                    <input
                      type="radio"
                      name="tableSelection"
                      checked={selectedRows === rowData}
                      onChange={(e) => setSelectedRows(rowData)}
                      id={`radio-${options.rowIndex}`}
                      className="custom-radio"
                    />
                    <label htmlFor={`radio-${options.rowIndex}`} />
                  </div>
                )}
              />
              {tableHeaders.map((header, index) => (
                <Column
                  key={index}
                  field={header.key}
                  className="p-3"
                  style={{ width: "80px" }}
                  headerClassName="quickHeader"
                  header={
                    <div className="d-flex justify-content-between p-3">
                      {header.label}
                      {MultiSelectFilter(
                        header.key,
                        getUniqueOptions(data, header.key),
                        tblFilter[header.key]
                      )}
                      {sort(header.key)}
                    </div>
                  }
                  body={(rowData) => renderTruncatedText(rowData[header.key])}
                />
              ))}
            </DataTable>
          </div>
          {/* <Pagination
            currentPage={currentPage}
            setCurrentPage={setCurrentPage}
            totalItems={filteredData?.length}
            itemsPerPage={itemsPerPage}
          /> */}
        </div>
        <div className="d-flex justify-content-end gap-3 tblFooter">
          <Button
            type="primary"
            style={{
              backgroundColor: "#212121",
              color: "white",
              height: "44px",
              borderRadius: "10px",
              padding: "10px",
            }}
            className="bg-dark "
            onClick={() => setNewBooking(true)}
          >
            <span className="btnfamily">No, Continue as New Booking</span>
          </Button>
          <Button
            type="primary"
            style={{
              backgroundColor: themeDetails.primaryBackgroundColor,
              color: "white",
              height: "44px",
              borderRadius: "10px",
              lineHeight: "24px",
              padding: "10px",
            }}
            onClick={() => setBookingSuccessMdl(true)}
          >
            <span className="btnfamily">Yes, Proceed </span>
          </Button>
        </div>
      </div>
      <BookingSuccess
        open={bookingSuccessMdl}
        close={() => setBookingSuccessMdl(false)}
      />
      <CreateNewBooking open={newBooking} close={() => setNewBooking(false)} />
    </div>
  );
};

export default Qbooking;
