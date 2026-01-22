import "./Shipments.css";
import { useDispatch, useSelector } from "react-redux";
import FilterableTable from "../../Components/FilterableTable/FilterableTable";
import { useCallback, useEffect, useState } from "react";
import {
  bookingRequest,
  filterBookingData,
  getDocumentTypes,
  resetBookingData,
  changeBookingHeader,
} from "../../Redux/Actions/BookingAction";
import Tab from "@mui/material/Tab";
import TabContext from "@mui/lab/TabContext";
import TabList from "@mui/lab/TabList";
import TabPanel from "@mui/lab/TabPanel";
import { Col, Row } from "antd";
import { ButtonDSRIcon, ButtonTextIcon } from "../../assets";
import {
  ResetBookingAction,
  SelectBookingAction,
} from "../../Redux/Actions/ViewBookingAction";
import ShipmentPopUp from "../../Components/ShipmentPopUp/ShipmentPopUp";
import SailingSchedules from "./SailingSchedules";
import { Link, Tooltip } from "@mui/material";
import { Link as RouterLink } from "react-router";

const AllShipments = () => {
  const dispatch = useDispatch();

  const [filterDays, setFilterDays] = useState(30);
  const { bookingHeaders, bookingData, bookingStatus, bookingFilteredData } =
    useSelector((state) => state.Booking);

  const { selectedBookingdata, loading, selectedShipmentDetails } = useSelector(
    (state) => state.ViewBooking
  );

  const [selectedTab, setSelectedTab] = useState("1");
  const filterData = useCallback(
    (status) => {
      if (status === "All") {
        dispatch(filterBookingData(bookingData));
      } else {
        dispatch(
          filterBookingData(
            bookingData.filter((item) => status.includes(item.status))
          )
        );
      }
    },
    [bookingData, dispatch]
  );
  const handleChange = (_event, newValue) => {
    switch (newValue) {
      case "1":
        filterData("All");

        break;
      case "2":
        filterData(["Booked", "Cargo Pickup", "Cargo Received"]);

        break;
      case "3":
        filterData(["In Transit", "Departed"]);

        break;
      case "4":
        filterData(["Arrived"]);

        break;
      case "5":
        filterData(["Delivered"]);

        break;
      case "6":
        filterData(["Cancelled"]);

        break;
      default:
        filterData("All");
    }

    setSelectedTab(newValue);
  };
  useEffect(() => {
    getData(filterDays);
    dispatch(getDocumentTypes());

    return () => {
      dispatch(resetBookingData());
    };
  }, []);
  const getData = (filter_days) => {
    dispatch(bookingRequest({ filterDays: filter_days | "" }));
  };
  const tabs = [
    {
      label: `All Bookings (${bookingStatus && bookingStatus["all"] | 0})`,
      key: "1",
    },
    {
      label: `Booked (${bookingStatus && bookingStatus["booked"] | 0})`,
      key: "2",
    },
    {
      label: `In Transit (${bookingStatus && bookingStatus["inTransit"] | 0})`,
      key: "3",
    },
    {
      label: `Arrived (${bookingStatus && bookingStatus["arrived"] | 0})`,
      key: "4",
    },
    {
      label: `Delivered (${bookingStatus && bookingStatus["delivered"] | 0})`,
      key: "5",
    },
    {
      label: `Cancelled (${bookingStatus && bookingStatus["cancelled"] | 0})`,
      key: "6",
    },
  ];

  const displayModal = (rowData) => {
    dispatch(SelectBookingAction(rowData));
  };
  const closeModal = () => {
    dispatch(ResetBookingAction());
  };
  return (
    <div
      style={{
        display: "flex",
        justifyContent: "center",
        width: "100%",
        minHeight: "85vh",
      }}
    >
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
                      textColor="primary"
                      onChange={handleChange}
                      aria-label="Tabs"
                    >
                      {tabs.map((tabItem) => (
                        <Tab
                          key={tabItem.key}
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
                    <div></div>
                    <div
                      style={{
                        width: "8vw",
                        display: "flex",
                        justifyContent: "space-around",
                      }}
                    >
                      <div
                        style={{
                          alignSelf: "center",
                          height: "32px",
                          width: "32px",
                        }}
                      >
                        <Tooltip title="Shipments">
                          <button className="btn btn-none p-0">
                            <img alt="Shipments" src={ButtonTextIcon} />
                          </button>
                        </Tooltip>
                      </div>
                      <div
                        style={{
                          alignSelf: "center",
                          width: "32px",
                          height: "32px",
                        }}
                        className="ms-1 me-2"
                      >
                        <Tooltip title="DSR Report">
                          <Link
                            component={RouterLink}
                            className="btn btn-none p-0"
                            to={"/NXT/dsrReport"}
                          >
                            <img
                              alt="DSR Report"
                              src={ButtonDSRIcon}
                              style={{ cursor: "pointer" }}
                            />
                          </Link>
                        </Tooltip>
                      </div>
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
                  <FilterableTable
                    tableBodyData={bookingFilteredData}
                    displayHeaders={bookingHeaders}
                    changeHeader={(val) => dispatch(changeBookingHeader(val))}
                    fileName={"Shipments"}
                    getData={(val) => getData(val)}
                    durationPicker={true}
                    selectedDuration={filterDays}
                    setSelectedDuration={setFilterDays}
                    displayModal={displayModal}
                    showSave={true}
                  />
                </TabPanel>
                <TabPanel value={"2"}>
                  <FilterableTable
                    tableBodyData={bookingFilteredData}
                    displayHeaders={bookingHeaders}
                    changeHeader={(val) => dispatch(changeBookingHeader(val))}
                    fileName={"Shipments"}
                    getData={(val) => getData(val)}
                    durationPicker={true}
                    selectedDuration={filterDays}
                    setSelectedDuration={setFilterDays}
                    displayModal={displayModal}
                    showSave={true}
                  />
                </TabPanel>
                <TabPanel value={"3"}>
                  <FilterableTable
                    tableBodyData={bookingFilteredData}
                    displayHeaders={bookingHeaders}
                    changeHeader={(val) => dispatch(changeBookingHeader(val))}
                    fileName={"Shipments"}
                    getData={(val) => getData(val)}
                    durationPicker={true}
                    selectedDuration={filterDays}
                    setSelectedDuration={setFilterDays}
                    displayModal={displayModal}
                    showSave={true}
                  />
                </TabPanel>
                <TabPanel value={"4"}>
                  <FilterableTable
                    tableBodyData={bookingFilteredData}
                    displayHeaders={bookingHeaders}
                    changeHeader={(val) => dispatch(changeBookingHeader(val))}
                    fileName={"Shipments"}
                    getData={(val) => getData(val)}
                    durationPicker={true}
                    selectedDuration={filterDays}
                    setSelectedDuration={setFilterDays}
                    displayModal={displayModal}
                    showSave={true}
                  />
                </TabPanel>
                <TabPanel value={"5"}>
                  <FilterableTable
                    tableBodyData={bookingFilteredData}
                    displayHeaders={bookingHeaders}
                    changeHeader={(val) => dispatch(changeBookingHeader(val))}
                    fileName={"Shipments"}
                    getData={(val) => getData(val)}
                    durationPicker={true}
                    selectedDuration={filterDays}
                    setSelectedDuration={setFilterDays}
                    displayModal={displayModal}
                    showSave={true}
                  />
                </TabPanel>
                <TabPanel value={"6"}>
                  <FilterableTable
                    tableBodyData={bookingFilteredData}
                    displayHeaders={bookingHeaders}
                    fileName={"Shipments"}
                    getData={(val) => getData(val)}
                    durationPicker={true}
                    selectedDuration={filterDays}
                    setSelectedDuration={setFilterDays}
                    displayModal={displayModal}
                    showSave={true}
                  />
                </TabPanel>
                {selectedBookingdata ? (
                  <ShipmentPopUp
                    open={selectedBookingdata && !loading}
                    selectedBooking={selectedBookingdata}
                    selectedBookingData={selectedShipmentDetails}
                    closePopUp={closeModal}
                  />
                ) : null}
              </Col>
            </TabContext>
          </Row>
        </div>

        <div style={{ width: "95vw" }} className="shipmentIndex pb-4 mx-auto">
          <SailingSchedules />
        </div>
      </div>
    </div>
  );
};

export default AllShipments;

{
  /* <ShipmentPopUp
  open={true}
  selectedBooking={{
    id: 21418,
    mode: "Ocean",
    origin: "JEBEL ALI(DUBAI)",
    status: "Received",
    arrival: null,
    orderNo: null,
    tosName: "C&F COST AND FREIGHT",
    shipment: "SHP0021672",
    departure: null,
    hblNumber: "JEA/NSA/HBL0000677",
    readyDate: null,
    bookedDate: "2025-09-25T10:51:30",
    pickupDate: null,
    bookingDate: "2025-09-25T10:51:30",
    destination: "NHAVA SHEVA (JNPT)",
    actualArrival: null,
    actualDeparture: null,
    estimatedArrival: "06-OCT-25",
    originCountryCode: "AE",
    estimatedDeparture: "27-SEP-25",
    destinationCountryCode: "IN",
  }}
  selectedBookingData={[
    {
      co2e: null,
      documents: [],
      milestones: [
        {
          id: 1,
          status: "COMPLETED",
          eventCode: "101",
          eventDate: "2025-09-22T11:42:17",
          milestone: "Order Confirmation",
          actualDate: "2025-09-22T11:42:17",
          plannedDate: "2025-09-22T11:42:17",
        },
        {
          id: 629,
          status: "INPROGRESS",
          eventCode: "CRD",
          eventDate: null,
          milestone: "Cargo Received",
          actualDate: null,
          plannedDate: null,
        },
        {
          id: 9,
          status: "INPROGRESS",
          eventCode: "201",
          eventDate: "2025-09-22T00:00:00",
          milestone: "Departure",
          actualDate: null,
          plannedDate: "2025-09-22T00:00:00",
        },
        {
          id: 11,
          status: "INPROGRESS",
          eventCode: "203",
          eventDate: "2025-09-24T00:00:00",
          milestone: "Arrival",
          actualDate: null,
          plannedDate: "2025-09-24T00:00:00",
        },
        {
          id: 15,
          status: "COMPLETED",
          eventCode: "304",
          eventDate: "2025-09-22T07:06:51.216",
          milestone: "Delivery Order",
          actualDate: "2025-09-22T07:06:51.216",
          plannedDate: "2025-09-22T07:06:51.216",
        },
        {
          id: 17,
          status: "INPROGRESS",
          eventCode: "306",
          eventDate: null,
          milestone: "Proof of delivery",
          actualDate: null,
          plannedDate: null,
        },
      ],
      co2eSummary: null,
      trackingEvents: [],
      shipmentSummary: {
        id: 21370,
        hsCode: "",
        notify: null,
        status: "Booked",
        billing: "#09DITORDINI PIERO   C. SAS",
        shipper: null,
        shipment: "SHP0021599",
        cargoType: "LCL CONTAINER",
        consignee: "#09DITORDINI PIERO   C. SAS",
        noOfUnits: 1350,
        cargoPickup: "No",
        packageType: "BAG(S)",
        totalVolume: 0.9,
        totalWeight: 1250,
        doorDelivery: "No",
        cargoReadyDate: null,
        noOfContainers: "1*40FT1",
        containerNumber: "CONT3986965",
        commodityDescription: null,
      },
      originMilestones: [
        {
          id: 6,
          status: "INPROGRESS",
          eventCode: "106",
          eventDate: null,
          milestone: "Cargo Warehouse Receipt",
          source_id: 21370,
          description: "Your Cargo warehouse receipt on ",
        },
        {
          id: 1,
          status: "COMPLETED",
          eventCode: "101",
          eventDate: "2025-09-22T11:42:17",
          milestone: "Order Confirmation",
          source_id: 21370,
          description: "Your shipment was successfully booked on 22-Sep-25",
        },
        {
          id: 2,
          status: "INPROGRESS",
          eventCode: "102",
          eventDate: null,
          milestone: "Cargo Readiness",
          source_id: 21370,
          description: "Your cargo was ready on ",
        },
        {
          id: 3,
          status: "INPROGRESS",
          eventCode: "103",
          eventDate: null,
          milestone: "Cargo Pickup",
          source_id: 21370,
          description: "Your cargo is scheduled for pickup on ",
        },
        {
          id: 8,
          status: "INPROGRESS",
          eventCode: "108",
          eventDate: null,
          milestone: "Container Stuffing Date",
          source_id: 21370,
          description: "Container stuffing is scheduled for ",
        },
        {
          id: 629,
          status: "INPROGRESS",
          eventCode: "CRD",
          eventDate: null,
          milestone: "Cargo Received",
          source_id: 21370,
          description: "Cargo Received ",
        },
      ],
      airTrackingEvents: null,
      freightMilestones: [
        {
          id: 9,
          status: "INPROGRESS",
          eventCode: "201",
          eventDate: "2025-09-22T00:00:00",
          milestone: "Departure",
          description: "Estimated vessel departure from origin is on 22-Sep-25",
        },
        {
          id: 10,
          status: "INPROGRESS",
          eventCode: "202",
          eventDate: null,
          milestone: "Transshipment Port",
          description: "Transshipment Port ",
        },
        {
          id: 11,
          status: "INPROGRESS",
          eventCode: "203",
          eventDate: "2025-09-24T00:00:00",
          milestone: "Arrival",
          description:
            "The vessel is estimated to arrive at destination on 24-Sep-25",
        },
      ],
      destinationMilestones: [
        {
          id: 14,
          status: "INPROGRESS",
          eventCode: "303",
          eventDate: null,
          milestone: "Cargo Arrival Notice",
          description: "Cargo Arrival Notice was issued on ",
        },
        {
          id: 17,
          status: "INPROGRESS",
          eventCode: "306",
          eventDate: null,
          milestone: "Proof of delivery",
          description: "Delivery is scheduled on ",
        },
        {
          id: 13,
          status: "INPROGRESS",
          eventCode: "302",
          eventDate: null,
          milestone: "Container De-Stuffing Date",
          description: "Container de-stuffing is scheduled for ",
        },
        {
          id: 15,
          status: "COMPLETED",
          eventCode: "304",
          eventDate: "2025-09-22T07:06:51.216",
          milestone: "Delivery Order",
          description: "Delivery Order was issued on 22-Sep-25",
        },
      ],
    },
  ]}
  closePopUp={closeModal}
/>; */
}
