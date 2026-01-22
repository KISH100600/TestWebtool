import "./FilterableTable.css";
import { MultiSelectableFilter } from "./MultiSelectableHeader";
import { SortableHeader } from "./SortableHeader";
import React, { lazy, useEffect, useRef, useState } from "react";
import SearchFilter from "../SearchFilter/SearchFilter";
import { Button, Grid, IconButton, Tooltip, Typography } from "@mui/material";
import { DatePicker, Image } from "antd";
import dayjs from "dayjs";
import { CalanderIcon } from "../../assets";
import moment from "moment/moment";
import FilterColumns from "./FilterColumns";
import { LuFileSpreadsheet } from "react-icons/lu";
import { BsFiletypePdf, BsGrid3X3GapFill } from "react-icons/bs";
import { SuccessToastAlert } from "../Toast/Toast";
import { Dropdown } from "primereact/dropdown";
import { CaretDownOutlined } from "@ant-design/icons";
import FilterableTableAccordion from "./FilterableTableAccordion";
import { DisplayHeader } from "./DisplayHeader";
const DisplayRow = lazy(() => import("./DisplayRow"));
const { RangePicker } = DatePicker;

function FilterableTable({
  tableBodyData = [],
  displayHeaders = [],
  rangePicker,
  exportOption = false,
  fileName,
  changeHeader,
  getData,
  startDate,
  endDate,
  setStartDate,
  setEndDate,
  durationPicker,
  selectedDuration,
  setSelectedDuration,
  exportPdf,
  displayModal,
  customAction,
  customActionTemplate,
  hideSaveOption,
  showAccordion,
  accordionHeaderInfo,
  accordionBodyKey,
  referer,
  hideShowMore,
  hideSearchBar,
  tableTitle,
  hideHeader,
  customSort,
  customSortAction,
  showSave,
}) {
  const [dateDifference, setDateDifference] = useState(30);
  const [displayColumns, setDisplayColumns] = useState(displayHeaders);

  const [minDate] = useState(dayjs(moment(endDate).subtract(180, "days")));
  const [filteredData, setFilteredData] = useState([]);
  const [transformedData, setTransformedData] = useState({});
  const [filterKeyData, setFilterKeyData] = useState({});
  const [sideBarOpen, setSideBarOpen] = useState(false);

  useEffect(() => {
    setFilteredData(tableBodyData);
    const transformed = tableBodyData.reduce((acc, curr) => {
      Object.keys(curr).forEach((key) => {
        if (curr[key]) {
          if (!acc[key]) acc[key] = [];
          const isAlreadyExist = acc[key].some(
            (item) => item.value === curr[key]
          );
          if (!isAlreadyExist) {
            acc[key].push({
              label: curr[key],
              value: curr[key],
              status: false,
            });
          }
        }
      });
      return acc;
    }, {});
    setTransformedData(transformed);
    const cleared = Object.keys(transformed).reduce((acc, key) => {
      acc[key] = [];
      return acc;
    }, {});
    setFilterKeyData(cleared);
  }, [tableBodyData, tableBodyData.length]);



  const filterKeyChange = (key, value) => {
    if (key !== "all") {
      let filterKeyList = filterKeyData;
      filterKeyList = {
        ...filterKeyList,
        [key]: value,
      };
      setFilterKeyData(filterKeyList);
      filterDataWithHeaders(filterKeyList);
    } else {
      resetFilterKeyList();
    }
  };
  const resetFilterKeyList = () => {
    const headers = Object.keys(filterKeyData).reduce((acc, key) => {
      acc[key] = [];
      return acc;
    }, {});
    setFilterKeyData(headers);
    filterDataWithHeaders(headers);
  };
  const filterDataWithHeaders = (filterKeyData) => {
    if (Object.keys(filterKeyData).some((item) => filterKeyData[item].length)) {
      const filteredData = tableBodyData.filter((rawRow) =>
        Object.keys(filterKeyData)
          .filter((item) => filterKeyData[item].length)
          .every((keyIndex) => {
            return filterKeyData[keyIndex].some(
              (valueIndex) =>
                valueIndex &&
                rawRow[keyIndex] &&
                valueIndex?.toString() == rawRow[keyIndex]?.toString()
            );
          })
      );

      setFilteredData(filteredData);
    } else {
      setFilteredData(tableBodyData);
    }
  };
  const calculateDays = (startDate, endDate) => {
    setStartDate(startDate.toDate());
    setEndDate(endDate.toDate());

    setDateDifference(
      moment(endDate.toDate()).diff(startDate.toDate(), "days")
    );
    getData(
      moment(startDate.toDate()).format("YYYY-MM-DD"),
      moment(endDate.toDate()).format("YYYY-MM-DD")
    );
  };

  const exportExcel = () => {
    const excelData = filteredData.map((row) => {
      const orderedRow = {};
      displayHeaders
        .filter((item) => item.status)
        .forEach((col) => {
          orderedRow[col.label] = row[col.key]; // Add data in the order of selected columns
        });
      return orderedRow;
    });

    import("xlsx").then((xlsx) => {
      const worksheet = xlsx.utils.json_to_sheet(excelData);
      const workbook = { Sheets: { data: worksheet }, SheetNames: ["data"] };
      const excelBuffer = xlsx.write(workbook, {
        bookType: "xlsx",
        type: "array",
      });

      saveAsExcelFile(
        excelBuffer,
        fileName
          ? fileName
          : "Excel" + moment(new Date()).format("YYYY-MMM-DD_hh:mm:ssA")
      );
    });
  };
  const saveAsExcelFile = (buffer, fileName) => {
    import("file-saver").then((module) => {
      if (module && module.default) {
        let EXCEL_TYPE =
          "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet;charset=UTF-8";
        let EXCEL_EXTENSION = ".xlsx";
        const data = new Blob([buffer], {
          type: EXCEL_TYPE,
        });

        module.default.saveAs(
          data,
          fileName + "_export_" + new Date().getTime() + EXCEL_EXTENSION
        );
      }
    });
  };
  const durationItems = [
    { label: "Past 30 Days", value: 30 },
    { label: "Past 60 Days", value: 60 },
    { label: "Past 90 Days", value: 90 },
    { label: "Past 180 Days", value: 180 },
  ];
  const valueTemplate = () => {
    return (
      <div>
        <Image
          src={CalanderIcon}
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
          Past {selectedDuration} Days
        </span>
        <CaretDownOutlined className="ms-1" style={{ color: "#67788E" }} />
      </div>
    );
  };
  const [showMore, setShowMore] = useState(false);
  const [selectedAccordionRow, setSelectedAccordionRow] = useState(null);
  const filterColumnEle = useRef();
  return (
    <div className="">
      {hideHeader ? null : (
        <Grid container sx={{ mb: 2, width: "100%" }}>
          <Grid size={5} sx={{ display: "flex", alignItems: "center" }}>
            {!hideSearchBar ? (
              <SearchFilter
                searchableData={tableBodyData}
                setFilteredData={(filteredData) => {
                  resetFilterKeyList();
                  setFilteredData(filteredData);
                }}
                customSort={customSort}
                customSortAction={customSortAction}
                refresh={() =>
                  durationPicker
                    ? getData(selectedDuration)
                    : getData(
                        moment(startDate.toDate()).format("YYYY-MM-DD"),
                        moment(endDate.toDate()).format("YYYY-MM-DD")
                      )
                }
              />
            ) : tableTitle ? (
              <Typography
                variant={"caption"}
                sx={{
                  fontWeight: "bold",
                  fontSize: "18px",
                  textDecoration: "underline",
                }}
              >
                {tableTitle}:
              </Typography>
            ) : null}
          </Grid>
          <Grid size={!exportPdf && !hideSaveOption ? 3 : 2.5}></Grid>
          {rangePicker ? (
            <Grid
              size={3.5}
              sx={{
                display: "flex",
                justifyContent: "space-around",
                alignItems: "center",
                border: "2px solid #E7EAF0",
                borderRadius: "5px",
                px: 1,
                // mt: "2vh",
              }}
            >
              <RangePicker
                placeholder={["From Date", "To Date"]}
                format={"DD-MM-YYYY"}
                size="middle"
                variant={"borderless"}
                style={{ width: "75%", color: "grey" }}
                value={[startDate, endDate]}
                minDate={minDate}
                maxDate={dayjs(new Date())}
                onChange={(val) => calculateDays(val[0], val[1])}
              />

              <Typography
                variant={"subtitle2"}
                sx={{ color: "grey", borderLeft: "2px solid grey", pl: 1 }}
              >
                {dateDifference} Days
              </Typography>
            </Grid>
          ) : null}
          {durationPicker ? (
            <>
              <Grid size={1.7} sx={{flexGrow: 1}}></Grid>
              <Grid
                size={1.3}
                sx={{
                  display: "flex",
                  justifyContent: "center",
                  alignItems: "center",
                  border: "2px solid #E7EAF0",
                  borderRadius: "5px",
                  width: "auto",
                  // px: 1,
                  // mt: "2vh",
                }}
              >
                <div
                  className="dropdownfield"
                  style={{ alignContent: "center" }}
                >
                  <Dropdown
                    value={selectedDuration}
                    onChange={(e) => {
                      setSelectedDuration(e.value);
                      getData(e.value);
                    }}
                    options={durationItems}
                    valueTemplate={valueTemplate}
                    className="w-full  "
                    style={{
                      border: "none",
                      background: "transparent",
                      width: "100%",
                    }}
                  />
                </div>
              </Grid>
            </>
          ) : null}
          {!rangePicker && !durationPicker ? <Grid size={3}></Grid> : null}
          <Grid
            size={0.5}
            sx={{
              display: "flex",
              // justifyContent: "space-around",
              alignItems: "center",
              px: 2,
            }}
          >
            {/* <img
              src={image1}
              alt="img"
              className="me-1"
              role="button"
              style={{ width: "12px", height: "13.5px" }}
              onClick={() => setSchedulemodal(true)}
            /> */}
            {!hideSaveOption ? (
              <Tooltip placement={"bottom"} title={"Filter Columns"}>
                <IconButton
                  aria-describedby={"filterColumnsPopOver"}
                  ref={filterColumnEle}
                  size={"small"}
                  onClick={() => setSideBarOpen((prev) => !prev)}
                >
                  <BsGrid3X3GapFill />
                </IconButton>
              </Tooltip>
            ) : null}

            <>
              {exportOption ? (
                <Tooltip placement={"bottom"} title={"Export to Excel"}>
                  <IconButton size={"small"} onClick={exportExcel}>
                    <LuFileSpreadsheet size={20} color="grey" />
                  </IconButton>
                </Tooltip>
              ) : null}
              {exportPdf ? (
                <Tooltip placement={"bottom"} title={"Export to PDF"}>
                  <IconButton size={"small"} onClick={exportExcel}>
                    <BsFiletypePdf size={20} color="grey" />
                  </IconButton>
                </Tooltip>
              ) : null}
            </>
          </Grid>
        </Grid>
      )}
      {tableBodyData.length ? (
        <Grid
          className={"filterTableContainer"}
          sx={{
            maxHeight: showMore ? "120vh" : "60vh",
            maxWidth: "100%",
            overflow: "auto",
          }}
        >
          {Object.keys(filterKeyData).length ? (
            <DisplayHeader
              tableBodyData={filterKeyData}
              handleChangeFilter={filterKeyChange}
              headersList={displayHeaders}
            />
          ) : null}
          <table
            className="scrolloftable table table-hover"
            style={{ width: "100%", position: "relative" }}
          >
            <thead>
              <tr style={{ position: "sticky", top: 0, zIndex: 99 }}>
                {displayColumns
                  .filter((col) => col.status)
                  .map((col) => (
                    <th
                      key={col.key}
                      style={{
                        fontFamily: "Roboto",
                        cursor: "pointer",
                        position: col.key === "action" ? "sticky" : "",
                        right: 0,
                        zIndex: 90,
                      }}
                    >
                      <div style={{ display: "flex", alignItems: "center" }}>
                        {col.label}

                        <MultiSelectableFilter
                          filterKey={col.key}
                          options={transformedData[col.key]}
                          value={filterKeyData[col.key] || []}
                          headerText={filteredData[col.key]}
                          filterKeyChange={filterKeyChange}
                          date={col["date"]}
                        />
                        <SortableHeader
                          col={col.key}
                          setFilteredData={setFilteredData}
                          filteredData={filteredData}
                        />
                      </div>
                    </th>
                  ))}
              </tr>
            </thead>
            <tbody>
              <>
                {filteredData.length ? (
                  <>
                    {filteredData.map((rowData, rowIndex) => (
                      <React.Fragment key={rowData.id + "_" + rowIndex}>
                        <tr style={{ position: "relative" }}>
                          {displayColumns
                            .filter((col) => col.status)
                            .map((col, index) => (
                              <td
                                style={{
                                  position:
                                    col.key === "action" ? "sticky" : "",
                                  right: 0,
                                  zIndex: 90,
                                }}
                                key={rowIndex + col.key + index}
                              >
                                <DisplayRow
                                  rowData={rowData}
                                  headerKeyData={col.key}
                                  headerInfo={col}
                                  displayModal={displayModal}
                                  customAction={customAction}
                                  customActionTemplate={customActionTemplate}
                                  indexKey={`${referer}Accordion${rowIndex}`}
                                  showAccordion={() =>
                                    setSelectedAccordionRow((prev) =>
                                      prev == rowIndex ? null : rowIndex
                                    )
                                  }
                                />
                              </td>
                            ))}
                        </tr>

                        {/* Optional: Accordion row below */}
                        {tableBodyData.length &&
                        showAccordion &&
                        selectedAccordionRow == rowIndex ? (
                          <tr style={{ width: "100%" }}>
                            <td
                              colSpan={
                                displayColumns.filter((col) => col.status)
                                  .length
                              }
                            >
                              <FilterableTableAccordion
                                indexKey={`${referer}Accordion${rowIndex}`}
                                headerInfo={accordionHeaderInfo}
                                bodyData={rowData[accordionBodyKey]}
                                tableTitle={tableTitle}
                                setSelectedAccordionParent={() =>
                                  setSelectedAccordionRow(null)
                                }
                                displayModal={() =>
                                  displayModal(
                                    tableBodyData.find(
                                      (item, index) =>
                                        index == selectedAccordionRow
                                    )
                                  )
                                }
                              />
                            </td>
                          </tr>
                        ) : null}
                      </React.Fragment>
                    ))}
                  </>
                ) : (
                  <tr>
                    <td colSpan={10}>
                      <Typography variant={"h6"} sx={{ textAlign: "center" }}>
                        No Records Found!
                      </Typography>
                    </td>
                  </tr>
                )}
              </>
            </tbody>
          </table>
          <FilterColumns
            showSave={showSave}
            headerColumns={displayColumns}
            setSideBarOpen={setSideBarOpen}
            sideBarOpen={sideBarOpen}
            changeDisplayColumns={setDisplayColumns}
            saveSideBarInfo={() => {
              changeHeader(displayColumns);
              setSideBarOpen(false);
              SuccessToastAlert("Columns Saved");
            }}
            filterColumnEle={filterColumnEle.current}
          />
        </Grid>
      ) : (
        <Typography variant={"h6"} sx={{ textAlign: "center" }}>
          No Records Found!
        </Typography>
      )}
      {!hideShowMore && tableBodyData.length ? (
        <Button
          variant={"outlined"}
          color={"grey"}
          style={{ textTransform: "none" }}
          className="p-1 px-2 mt-2"
          onClick={() => setShowMore(!showMore)}
        >
          {showMore ? "Show Less" : "Show More"}
        </Button>
      ) : null}
    </div>
  );
}

export default React.memo(FilterableTable);
