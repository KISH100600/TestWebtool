import "./POMS.css";
import { useDispatch, useSelector } from "react-redux";
import { useEffect, useState } from "react";
import Tab from "@mui/material/Tab";
import TabContext from "@mui/lab/TabContext";
import TabList from "@mui/lab/TabList";
import TabPanel from "@mui/lab/TabPanel";
import { Col, Row } from "antd";
import { ButtonDSRIcon, ButtonTextIcon } from "../../assets";
import {
  getPOCountryData,
  getPOData,
  getPOProductData,
  getPOSupplierData,
  removePOMSBooking,
  selectPOMSBooking,
  changePOMSPurchaseHeader,
  changePOMSSupplierHeader,
  changePOMSCountryHeader,
  changePOMSProductHeader,
} from "../../Redux/Actions/NewPOMSAction";
import ShipmentPopUp from "../../Components/ShipmentPopUp/ShipmentPopUp";
import FilterableTable from "../../Components/FilterableTable/FilterableTable";

const AllPOMS = ({ setShowDSR }) => {
  const dispatch = useDispatch();

  const {
    poData,
    poHeaderData,
    supplierData,
    supplierHeaderData,
    countryData,
    countryHeaderData,
    productsData,
    productsHeaderData,
    selectedPOMSBooking,
    selectedPOMSBookingData,
    loading,
  } = useSelector((state) => state.POMS);
  const { themeDetails } = useSelector((state) => state.Theme);

  const [selectedTab, setSelectedTab] = useState("1");

  const handleChange = (event, newValue) => {
    switch (newValue) {
      case "1":
        dispatch(getPOData({ type: "PURCHASE_ORDER", duration: 90 }));
        break;
      case "2":
        dispatch(getPOSupplierData({ type: "SUPPLIERS", duration: 90 }));
        break;
      case "3":
        dispatch(getPOCountryData({ type: "COUNTRY", duration: 90 }));
        break;
      case "4":
        dispatch(getPOProductData({ type: "PRODUCT", duration: 90 }));
        break;

      default:
      // filterData("All");
    }

    setSelectedTab(newValue);
  };
  useEffect(() => {
    dispatch(getPOData({ type: "PURCHASE_ORDER", duration: 90 }));
  }, []);

  const tabs = [
    {
      label: `Purchase Order`,
      key: "1",
    },
    {
      label: `Suppliers`,
      key: "2",
    },
    {
      label: `Country`,
      key: "3",
    },
    {
      label: `Product`,
      key: "4",
    },
  ];
  const displayModal = (rowData) => {
    dispatch(selectPOMSBooking(rowData));
  };
  const closeModal = (rowData) => {
    dispatch(removePOMSBooking(rowData));
  };

  const productsAccordionHeaderInfo = [
    { label: "Product", key: "product", status: true },
    {
      label: "Product Code",
      key: "productCode",
      status: true,
    },
    {
      label: "Product Name",
      key: "productName",
      status: true,
    },
    {
      label: "Supplier Name",
      key: "supplierName",
      status: true,
    },
    { label: "Ordered", key: "ordered", status: true },
    { label: "Pending", key: "pending", status: true },
    { label: "Booked", key: "booked", status: true },
    {
      label: "In-Transit",
      key: "inTransit",
      status: true,
    },
    {
      label: "Delivered",
      key: "delivered",
      status: true,
    },
    // { label: "Action", key: "action", status: true },
  ];

  const shipperAccordionHeaderInfo = [
    { label: "Order No", key: "product", status: true },
    {
      label: "Supplier Name",
      key: "supplierName",
      status: true,
    },
    { label: "Ordered", key: "ordered", status: true },
    { label: "Pending", key: "pending", status: true },
    { label: "Booked", key: "booked", status: true },
    {
      label: "In-Transit",
      key: "inTransit",
      status: true,
    },
    {
      label: "Delivered",
      key: "delivered",
      status: true,
    },
    { label: "Action", key: "action", status: true },
  ];
  return (
    <div style={{ display: "flex", justifyContent: "center", width: "100%" }}>
      <div
        style={{
          width: "100%",
          backgroundColor: "rgb(248, 250, 252)",
          marginTop: "2vh",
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
                        //   color: ThemeConfig.PrimaryBackground, // selected tab text color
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
                            onClick={() => setShowDSR(false)}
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
                            onClick={() => setShowDSR(true)}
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
                  overflow: "hidden",
                }}
              >
                <TabPanel value={"1"}>
                  <FilterableTable
                    tableBodyData={poData}
                    displayHeaders={poHeaderData}
                    changeHeader={(val) => dispatch(changePOMSPurchaseHeader(val))}
                    fileName={"PurchaseOrders"}
                    displayModal={displayModal}
                    // hideSaveOption={true}
                    hideSaveOption={true}
                    showAccordion={true}
                    accordionHeaderInfo={productsAccordionHeaderInfo}
                    accordionBodyKey={"product"}
                    referer={"purchaseOrder"}
                    tableTitle={"Products"}
                    showSave={true}
                  />
                </TabPanel>
                <TabPanel value={"2"}>
                  <FilterableTable
                    tableBodyData={supplierData}
                    displayHeaders={supplierHeaderData}
                    changeHeader={(val) => dispatch(changePOMSSupplierHeader(val))}
                    fileName={"Suppliers"}
                    displayModal={displayModal}
                    // hideSaveOption={true}
                    hideSaveOption={true}
                    showAccordion={true}
                    accordionHeaderInfo={shipperAccordionHeaderInfo}
                    accordionBodyKey={"product"}
                    referer={"supplier"}
                    tableTitle={"Orders"}
                    showSave={true}
                  />
                </TabPanel>
                <TabPanel value={"3"}>
                  <FilterableTable
                    tableBodyData={countryData}
                    displayHeaders={countryHeaderData}
                    changeHeader={(val) => dispatch(changePOMSCountryHeader(val))}
                    fileName={"Country"}
                    displayModal={displayModal}
                    // hideSaveOption={true}
                    hideSaveOption={true}
                    showAccordion={true}
                    accordionHeaderInfo={productsAccordionHeaderInfo}
                    accordionBodyKey={"product"}
                    referer={"country"}
                    tableTitle={"Orders"}
                    showSave={true}
                  />
                </TabPanel>
                <TabPanel value={"4"}>
                  <FilterableTable
                    tableBodyData={productsData}
                    displayHeaders={productsHeaderData}
                    changeHeader={(val) => dispatch(changePOMSProductHeader(val))}
                    fileName={"Products"}
                    displayModal={displayModal}
                    // hideSaveOption={true}
                    hideSaveOption={true}
                    referer={"product"}
                    showSave={true}
                  />
                </TabPanel>
              </Col>
            </TabContext>
            {selectedPOMSBooking ? (
              <ShipmentPopUp
                open={selectedPOMSBooking && !loading}
                selectedBooking={selectedPOMSBooking}
                selectedBookingData={selectedPOMSBookingData}
                closePopUp={closeModal}
              />
            ) : null}
          </Row>
        </div>
      </div>
    </div>
  );
};

export default AllPOMS;
