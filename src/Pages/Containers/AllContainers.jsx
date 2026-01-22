import React, { Suspense } from "react";
import "./Containers.css";

import { setShowText } from "../../Redux/Actions/GlobalActions";
import { useDispatch, useSelector } from "react-redux";
import FilterableTable from "../../Components/FilterableTable/FilterableTable";
import { useCallback, useEffect, useState } from "react";
import {
  containerRequest,
  filterContainerData,
} from "../../Redux/Actions/AgentContainerAction";
import Tab from "@mui/material/Tab";
import TabContext from "@mui/lab/TabContext";
import TabList from "@mui/lab/TabList";
import TabPanel from "@mui/lab/TabPanel";
import { Col, Row } from "antd";
import { ButtonDSRIcon, ButtonTextIcon } from "../../assets";
import {
  ResetSelectedContainerAction,
  SelectContainerAction,
  ViewContainerAction,
} from "../../Redux/Actions/ViewContainerAction";
import ContainerPopUp from "../../Components/ContainerPopUp/ContainerPopUp";

const AllContainers = () => {
  const dispatch = useDispatch();

  const [filterDays, setFilterDays] = useState(30);
  const { themeDetails } = useSelector((state) => state.Theme);

  const { bookingHeaders, bookingData, bookingStatus, bookingFilteredData } =
    useSelector((state) => state.AgentContainerList);

  const { selectedBookingdata, viewBookingData, loading } = useSelector(
    (state) => state.ViewContainer
  );

  const [selectedTab, setSelectedTab] = useState("1");
  const filterData = useCallback((status) => {
    dispatch(
      filterContainerData(
        bookingData.filter((item) => status.includes(item.export_import))
      )
    );
  });
  const handleChange = (event, newValue) => {
    switch (newValue) {
      case "1":
        filterData("Export");

        break;
      case "2":
        filterData("Import");

        break;
      default:
        filterData("Export");
    }

    setSelectedTab(newValue);
  };
  const displatch = useDispatch();
  useEffect(() => {
    getShipmentData(filterDays);
  }, []);
  useEffect(() => {
    if (bookingData?.length) {
      filterData("Export");
    }
  }, [bookingData]);
  const getShipmentData = (filter_days) => {
    const payload = {
      booking_type: "",
      status: "",
      spagesize: "",
      sperpage: "",
      booking_number: "",
      origin: "",
      destination: "",
      mode: "",
      etd: "",
      eta: "",
      filter_days: filter_days ? filter_days : "",
      filter_month: "",
    };

    displatch(containerRequest({ payload }));
  };
  const tabs = [
    {
      label: `Import (${bookingStatus && bookingStatus["EXPORT"] | 0})`,
      key: "1",
    },
    {
      label: `Export (${bookingStatus && bookingStatus["IMPORT"] | 0})`,
      key: "2",
    },
  ];
  const displayModal = (rowData) => {
    const containerId = rowData?.container?.split("|")?.[1];
    dispatch(SelectContainerAction(rowData));
    dispatch(ViewContainerAction({ container_id: containerId }));
  };
  const closeViewBooking = () => {
    dispatch(ResetSelectedContainerAction());
  };

  return (
    <div style={{ display: "flex", justifyContent: "center", width: "100%" }}>
      <div
        style={{
          width: "100%",
          backgroundColor: "rgb(248, 250, 252)",
        }}
      >
        <div style={{ display: "flex", justifyContent: "center" }}>
          <Row
            className="mt-3 border"
            style={{ borderRadius: "8px", width: "95%" }}
          >
            <TabContext value={selectedTab}>
              <Col
                span={24}
                style={{ backgroundColor: "#F8FAFC", borderRadius: "8px" }}
              >
                <Row justify="between" style={{ height: "8vh" }}>
                  <Col span={19}>
                    <TabList
                      onChange={handleChange}
                      sx={{
                        "& .MuiTabs-indicator": {
                          backgroundColor: themeDetails.primaryBackgroundColor, // custom indicator color
                        },
                        "& .MuiTab-root": {
                          color: "#888", // default text color
                        },
                        // "& .Mui-selected": {
                        //   color: "#F01E1E", // selected tab text color
                        // },
                      }}
                      aria-label="Tabs"
                    >
                      {tabs.map((tabItem) => (
                        <Tab
                          sx={{
                            textTransform: "none",
                          }}
                          label={tabItem.label}
                          value={tabItem.key}
                        />
                      ))}
                    </TabList>
                  </Col>
                  <Col
                    span={5}
                    className="viewtab-col d-flex justify-content-end"
                    style={{
                      borderBottom: "1px solid #e7eaf0",
                      height: "8vh",
                      float: "right",
                      paddingRight: "1vw",
                    }}
                  >
                    <div className="d-flex align-items-center">
                      <>
                        <div
                          style={{
                            alignSelf: "center",
                            height: "32px",
                            width: "32px",
                          }}
                        >
                          <img
                            src={ButtonTextIcon}
                            style={{ cursor: "pointer" }}
                            onClick={() => displatch(setShowText(false))}
                          />
                        </div>
                        <div
                          style={{
                            alignSelf: "center",
                            width: "32px",
                            height: "32px",
                          }}
                          className="ms-1 me-2"
                        >
                          <img
                            src={ButtonDSRIcon}
                            style={{ cursor: "pointer" }}
                            onClick={() => displatch(setShowText(true))}
                          />
                        </div>
                      </>
                    </div>
                  </Col>
                </Row>
              </Col>
              <Col
                span={24}
                style={{
                  backgroundColor: "white",
                  borderRadius: "8px",
                  minHeight: "60vh",
                }}
              >
                <TabPanel value={"1"}>
                  <Suspense fallback={<h1>Loading...</h1>}>
                    <FilterableTable
                      tableBodyData={bookingFilteredData}
                      displayHeaders={bookingHeaders}
                      // changeHeader={(val) => displatch(changeGrnHeader(val))}
                      fileName={"Shipments"}
                      getData={(val) => getShipmentData(val)}
                      durationPicker={true}
                      selectedDuration={filterDays}
                      setSelectedDuration={setFilterDays}
                      displayModal={displayModal}
                      customSort={true}
                      customSortAction={displayModal}
                      showSave={true}
                    />
                  </Suspense>
                </TabPanel>
                <TabPanel value={"2"}>
                  <FilterableTable
                    tableBodyData={bookingFilteredData}
                    displayHeaders={bookingHeaders}
                    // changeHeader={(val) => displatch(changeGrnHeader(val))}
                    // rangePicker={true}
                    // startDate={dayjs(fromDate)}
                    // endDate={dayjs(toDate)}

                    fileName={"Shipments"}
                    getData={(val) => getShipmentData(val)}
                    durationPicker={true}
                    selectedDuration={filterDays}
                    setSelectedDuration={setFilterDays}
                    displayModal={displayModal}
                    customSort={true}
                    customSortAction={displayModal}
                  />
                </TabPanel>
                {selectedBookingdata ? (
                  <ContainerPopUp
                    open={selectedBookingdata && !loading}
                    closePopUp={(val) => {
                      closeViewBooking(val);
                    }}
                    selectedBooking={selectedBookingdata}
                    selectedBookingData={viewBookingData}
                  />
                ) : null}
              </Col>
            </TabContext>
          </Row>
        </div>
      </div>
    </div>
  );
};

export default React.memo(AllContainers);
