import React, { useState, useEffect, useRef } from "react";
import { Input, Image, Row, Col, Tooltip, Button } from "antd";
import { Button as PRButton } from "primereact/button";
import Search from "../../../assets/SearchVector.svg";
import { DataTable } from "primereact/datatable";
import { datas } from "./data";
import { MultiSelect } from "primereact/multiselect";
import { Column } from "primereact/column";
import { CloseOutlined } from "@ant-design/icons";
import { Tag } from "primereact/tag";
import { IconButton } from "@mui/material";
import ExpandLessIcon from "@mui/icons-material/ExpandLess";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import { Dropdown } from "primereact/dropdown";
import { CaretDownOutlined } from "@ant-design/icons";
import cal from "../../../assets/calVector.svg";
import ttlShipment from "../../../assets/ttlShipment.svg";
import ttlBookAmt from "../../../assets/ttlBookAmt.svg";
import money from "../../../assets/money.png";
import ArrowDropUpIcon from "@mui/icons-material/ArrowDropUp";
import ArrowDropDownIcon from "@mui/icons-material/ArrowDropDown";
import { useDispatch, useSelector } from "react-redux";
import { InvoiceCashAction } from "../../../Redux/Actions/InvoiceCashAction";
import { HiArrowDownTray } from "react-icons/hi2";
import { BsThreeDotsVertical } from "react-icons/bs";
import { IoCloseCircleSharp } from "react-icons/io5";

const CashTable = ({
  setSelectedDropdownItemForCash,
  selectedDropdownItemForCash,
  setFilterValueCash,
}) => {
  const { themeDetails } = useSelector((state) => state.Theme);
  const [searchvalue, setSearchvalue] = useState("");
  const [expandedRows, setExpandedRows] = useState([]);
  const [selectedData, setSelectedData] = useState([]);
  const [showDownload, setShowDownload] = useState(false);
  const invoice = useSelector((state) => state.InvoiceC.InvoiceCash);
  // const invoiceCashData = datas?.map((data) => data);
  // const invoiceCashData = invoice
  const [filteredData, setFilteredData] = useState(invoice?.data);
  const [data, setData] = useState(filteredData);
  const [clicked, setClicked] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;
  const [showAllData, setshowAllData] = useState(false);
  const [scrollHeight, setscrollHeight] = useState("583px");
  const [sortConfig, setSortConfig] = useState({ key: "", direction: "" });
  const [selectfield, setselectfield] = useState("");
  const [popoverVisible, setPopoverVisible] = useState(false); // State to control Popover visibility

  const items = [
    "Past 30 Days",
    "Past 3 Months",
    "Past 6 Months",
    "Past 1 Year",
  ];
  useEffect(() => {
    const filterDaysMap = {
      "Past 30 Days": 30,
      "Past 3 Months": 91,
      "Past 6 Months": 182,
      "Past 1 Year": 365,
    };
    setFilterValueCash(filterDaysMap[selectedDropdownItemForCash]);
  }, [selectedDropdownItemForCash]);

  const handleSubmit = () => {};

  //   table
  const [tblFilter, setTblFilter] = useState({
    shipment_id: [],
    pol: [],
    pod: [],
    booking_date_and_time: [],
    service: [],
    etd: [],
    eta: [],
  });
  // const payload = {
  //   filter_month: selectedDropdownItemForCash,
  //   spagesize: "",
  //   sperpage: "",
  //   invoice_no: "",
  //   origin: "",
  //   destination: "",
  //   mode: "",
  //   from_date: "",
  //   to_date: "",
  // };
  // const payload = {
  //   subledgerId:"609766",
  //   companyId: "237"
  // }
  // useEffect(() => {
  //   dispatch(InvoiceCashAction({ payload }));
  // }, [ selectedDropdownItemForCash]);

  useEffect(() => {
    const filterDataTable = invoice?.data?.filter((filteredItem) =>
      Object.keys(tblFilter).every(
        (key) =>
          tblFilter[key]?.length === 0 ||
          tblFilter[key]?.includes(filteredItem[key])
      )
    );
    setFilteredData(filterDataTable);
    setCurrentPage(1);
  }, [tblFilter]);

  //for search
  useEffect(() => {
    const lowercasedFilter = searchvalue?.toLowerCase();
    const filteredData = invoice?.data?.filter((item) =>
      Object.keys(item).some((key) =>
        String(item[key]).toLowerCase().includes(lowercasedFilter)
      )
    );
    setFilteredData(filteredData);
    setCurrentPage(1);
  }, [searchvalue, invoice?.data]);

  const getUniqueOptions = (array, key) => {
    if (!Array.isArray(array) || !array?.length) {
      return [];
    }
    return Array.from(new Set(array.map((data) => data[key]))).map(
      (value, index) => ({
        label: value,
        value,
        key: index,
      })
    );
  };
  const valueTemplate = () => {
    return (
      <div>
        <Image
          src={cal}
          alt="cal"
          style={{
            width: "12px",
            height: "12px",
            marginTop: "-2px",
            marginRight: "7px",
          }}
        />
        <span
          style={{
            color: "#495A6E",
            fontWeight: "400",
            fontSize: "13px",
            lineHeight: "19px",
            letterSpacing: "1%",
            textAlign: "center",
          }}
        >
          {selectedDropdownItemForCash}
        </span>
        <CaretDownOutlined className="ms-1" style={{ color: "#67788E" }} />
      </div>
    );
  };
  const dropdownbutton = document.querySelector(".p-dropdown-trigger");
  if (dropdownbutton) {
    dropdownbutton.remove();
  }
  useEffect(() => {
    if (clicked) {
      setData(filteredData);
    }
  }, [clicked]);
  const renderTruncatedText = (text, length = 20) => {
    text = text ? String(text) : "";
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
  const startIndex = (currentPage - 1) * itemsPerPage;
  // const endIndex = startIndex + itemsPerPage;

  //   Extract the data for the current page
  // const currentPageData = filteredData?.slice(startIndex, endIndex);

  const currentPageData = showAllData
    ? filteredData
    : filteredData?.slice(
        startIndex,
        10
        // startIndex + itemsPerPage
      );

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
        shipment_id: [],
        pol: [],
        pod: [],
        booking_date_and_time: [],
        service: [],
        etd: [],
        eta: [],
      });
    } else {
      setTblFilter((prevFilters) => ({
        ...prevFilters,
        [field]: filterValues,
      }));
    }
  };

  function MultiSelectFilter(
    filterKey,
    options,
    value,
    headerText,
    additionalStyles
  ) {
    const renderOption = (option) => {
      if (option?.label?.length <= 14) {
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
    const dynamicWidth = headerText?.length * 8 + "px";
    return (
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
    { label: "Shipment", key: "shipment" },
    { label: "POL", key: "pol" },
    { label: "POD", key: "pod" },
    { label: "Booking Date & Time", key: "bookedDate" },
    { label: "Services", key: "services" },
    { label: "ETD", key: "ETD" },
    { label: "ETA", key: "ETA" },
  ];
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
                  {item}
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
                <div>
                  {field === "shipment" ? "Shipment" : ""}
                  {field === "pol" ? "POL" : ""}
                  {field === "pod" ? "POD" : ""}
                  {field === "bookedDate" ? "Booking Date & Time" : ""}
                  {field === "services" ? "Services" : ""}
                  {field === "ETD" ? "ETD" : ""}
                  {field === "ETA" ? "ETA" : ""}
                  &nbsp; :
                  {filterValues?.length === 1 ? (
                    <span className="me-2">{filterValues[0]}</span>
                  ) : (
                    <span>
                      {filterValues[0]}&nbsp;
                      <PRButton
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
                      </PRButton>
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

  const handleRowToggle = (e) => {
    let newExpandedRows = expandedRows ? [...expandedRows] : [];
    if (newExpandedRows.includes(e.data)) {
      newExpandedRows = newExpandedRows?.filter((item) => item !== e.data);
    } else {
      newExpandedRows.push(e.data);
    }
    setExpandedRows(newExpandedRows);
  };

  const expanderColumnBody = (rowData) => {
    return (
      <div
        onClick={(e) => handleRowToggle({ originalEvent: e, data: rowData })}
      >
        {expandedRows?.includes(rowData) ? (
          <ArrowDropUpIcon />
        ) : (
          <ArrowDropDownIcon />
        )}
      </div>
    );
  };
  const rowExpansionTemplate = (data) => {
    const actionBody = (rowData) => {
      return (
        <div style={{ paddingTop: 10, paddingBottom: 10 }}>
          <Button
            type="primary"
            style={{
              background: showDownload
                ? ""
                : themeDetails.primaryBackgroundColor,
              width: 160,
            }}
            onClick={() => window.open(rowData.download_link, "_blank")}
            disabled={showDownload}
          >
            Download
          </Button>
        </div>
      );
    };

    return (
      <div className="p-3">
        <DataTable
          value={data.cash}
          selectionMode="multiple"
          selection={selectedData}
          onSelectionChange={(e) => {
            setSelectedData(e.value);
            setShowDownload(e.value.length > 1);
          }}
        >
          <Column
            selectionMode="multiple"
            style={{ width: 70 }}
            align={"center"}
          />
          <Column
            field="transactions"
            header="Transaction"
            style={{ width: 230 }}
          ></Column>
          <Column
            field="paymentMethod"
            header="Payment Method"
            style={{ width: 230 }}
          ></Column>
          <Column
            field="transactionsDate_time"
            header="Transaction Date & Time"
            style={{ padding: 10, width: 230 }}
          ></Column>
          <Column
            field="actions"
            header={
              <div>
                Action &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
                {showDownload && (
                  <span>
                    <HiArrowDownTray size={16} role="button" />
                  </span>
                )}
              </div>
            }
            body={actionBody}
            style={{ width: 150 }}
          ></Column>
        </DataTable>
      </div>
    );
  };

  const rowClassName = (rowData) => {
    return {
      "highlighted-row": rowData.shipment_id === "Total Shipments",
    };
  };

  return (
    <div style={{ maxWidth: "1255px", background: "white", padding: "34px" }}>
      <div>
        <div className="invoiceTab d-flex justify-content-between">
          <Input
            placeholder="Search booking id,origin,destination..."
            prefix={
              <Image
                src={Search}
                alt="search"
                style={{ marginTop: "-4px" }}
                className="pe-1"
              />
            }
            className="search-input"
            style={{
              width: "350px",
              height: "36px",
              borderRadius: "6px",
              border: "2px solid #E7EAF0",
              padding: "9px 11px 9px 11px",
            }}
            value={searchvalue}
            onChange={(e) => setSearchvalue(e.target.value)}
            onKeyDown={(e) => handleSubmit(e)}
          />
          <div
            className="dropdownfield mx-2"
            style={{ alignContent: "center" }}
          >
            <Dropdown
              value={selectedDropdownItemForCash}
              onChange={(e) => {
                setSelectedDropdownItemForCash(e.value);
              }}
              options={items}
              valueTemplate={valueTemplate}
              className="w-full md:w-14rem datehover"
              style={{ border: "none" }}
            />
          </div>
        </div>
      </div>
      <Row className="mt-4">
        <Col style={{ borderRight: "1px solid #E7EAF0" }}>
          <div
            className="d-flex flex-direction-column gap-3 "
            style={{ paddingRight: "50px" }}
          >
            <img src={ttlShipment} alt="credit" />
            <div>
              <div className="creditText">Total Shipments</div>
              <div className="creditTextAmt">
                {invoice?.statuswise_count?.[0]?.["Total Shipments"]}
              </div>
            </div>
          </div>
        </Col>
        <Col style={{ borderRight: "1px solid #E7EAF0" }}>
          <div
            className="d-flex flex-direction-column gap-3"
            style={{ paddingLeft: 50, paddingRight: 50 }}
          >
            <img src={ttlBookAmt} alt="credit" />
            <div>
              <div className="creditText">Total Booking Amount </div>
              <div className="creditTextAmt">
                {invoice?.statuswise_count?.[0]?.["Total Booking Amount "]}
              </div>
            </div>
          </div>
        </Col>
        <Col>
          <div
            className="d-flex flex-direction-column gap-3"
            style={{ paddingLeft: 50 }}
          >
            <img src={money} alt="credit" />
            <div>
              <div className="creditText">Pending Amount </div>
              <div className="creditTextAmt">
                {invoice?.statuswise_count?.[0]?.["Pending Amount "]}
              </div>
            </div>
          </div>
        </Col>
      </Row>
      <div className="mt-4">
        <div
          style={{
            backgroundColor: "white",
          }}
          className="mt-5"
        >
          <div>
            {Object.keys(tblFilter)?.some(
              (key) => tblFilter[key]?.length > 0
            ) && (
              <div
                className="d-flex ps-2 justify-content-between "
                style={{
                  padding: "10px 0px",
                  marginTop: "-43px",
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
            <div>
              <DataTable
                value={filteredData}
                selectionMode="multiple"
                scrollable={true}
                className="scrolloftable"
                scrollHeight={scrollHeight}
                expandedRows={expandedRows}
                onRowToggle={(e) => setExpandedRows(e.data)}
                rowExpansionTemplate={rowExpansionTemplate}
                rowClassName={rowClassName}
              >
                {tableHeaders.map((header, index) => (
                  <Column
                    key={index}
                    field={header.key}
                    className="p-3"
                    style={{
                      width: `${
                        header.key === "bookedDate" ? "150px" : "80px"
                      }`,
                    }}
                    header={
                      <div className="d-flex justify-content-between p-3">
                        {header.label}
                        {MultiSelectFilter(
                          header.key,
                          getUniqueOptions(data, header.key),
                          tblFilter[header.key],
                          header.label
                        )}
                        {sort(header.key)}
                      </div>
                    }
                    body={(rowData) => renderTruncatedText(rowData[header.key])}
                  />
                ))}
                <Column
                  expander
                  style={{ width: "3em" }}
                  body={expanderColumnBody}
                />
              </DataTable>
            </div>
            {filteredData?.length > 10 && (
              <span
                role="button"
                className="show-more"
                onClick={() => {
                  return (
                    setshowAllData(!showAllData),
                    setscrollHeight((prev) =>
                      prev === "583px" ? "1243px" : "583px"
                    )
                  );
                }}
              >
                {showAllData ? "Show Less" : "Show More"}
              </span>
            )}
            {/* <Pagination
              currentPage={currentPage}
              setCurrentPage={setCurrentPage}
              totalItems={filteredData?.length}
              itemsPerPage={itemsPerPage}
            /> */}
          </div>
        </div>
      </div>
    </div>
  );
};

export default CashTable;
