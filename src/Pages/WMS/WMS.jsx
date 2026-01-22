import { useEffect, useState } from "react";
import Tab from "@mui/material/Tab";
import TabContext from "@mui/lab/TabContext";
import TabList from "@mui/lab/TabList";
import TabPanel from "@mui/lab/TabPanel";
import GRNTable from "./Components/GRNTable/GRNTable";
import { Col, Row } from "antd";
import GDNTable from "./Components/GDNTable/GDNTable";
import StockSummaryTable from "./Components/StockSummaryTable/StockSummaryTable";
import StockAging from "./Components/StockAging/StockAging";
import StockLedger from "./Components/StockLedger/StockLedger";
import StockMovement from "./Components/StockMovement/StockMovement";
import StockLiveStatusTable from "./Components/StockLiveStatus/StockLiveStatusTable";
import OrderTrackingReportTable from "./Components/OrderTrackingReport/OrderTrackingReportTable";
import StockMovementReportTable from "./Components/StockMovementReport/StockMovementReportTable";
import SKULiveTrackingStatusTable from "./Components/SKULiveTrackingStatus/SKULiveTrackingStatusTable";
import PurchaseOrderReportTable from "./Components/PurchaseOrderReport/PurchaseOrderReportTable";
import { useSelector } from "react-redux";

const WMS = () => {
  const [selectedTab, setSelectedTab] = useState("");

  const handleChange = (event, newValue) => {
    setSelectedTab(newValue);
  };
  const { themeDetails } = useSelector((state) => state.Theme);

  const [subModuleList, setSubModuleList] = useState([
    {
      lable: "GRN Summary",
      key: "GRN_SUMMARY",
    },
    {
      lable: "GDN Summary",
      key: "GDN_SUMMARY",
    },
    {
      lable: "Stock Summary",
      key: "STOCK_SUMMARY",
    },
    {
      lable: "Stock Ageing",
      key: "STOCK_AGEING",
    },
    {
      lable: "Stock Ledger",
      key: "STOCK_LEDGER",
    },
    {
      lable: "Stock Movement",
      key: "STOCK_MOVEMENT",
    },
    {
      lable: "Stock Live Status",
      key: "STOCK_LIVE_STATUS",
    },
    {
      lable: "Order Tracking Report",
      key: "ORDER_TRACKING_REPORT",
    },
    {
      lable: "Stock Movement Report",
      key: "STOCK_MOVEMENT_REPORT",
    },
    {
      lable: "SKU Live Tracking Status",
      key: "SKU_LIVE_TRACKING_STATUS",
    },
    {
      lable: "Purchase Order Report",
      key: "PURCHASE_ORDER_REPORT",
    },
  ]);

  useEffect(() => {
    setSelectedTab(subModuleList[0].key);
  }, []);

  return (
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
              <Col span={24}>
                <TabList
                  textColor="primary"
                  onChange={handleChange}
                  variant="scrollable"
                  scrollButtons="auto"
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
                  {subModuleList.map((val, index) => (
                    <Tab
                      sx={{
                        textTransform: "none",
                      }}
                      label={val.lable}
                      value={val.key}
                    />
                  ))}
                </TabList>
              </Col>
            </Row>
          </Col>
          <Col
            span={24}
            style={{
              paddingInline: "20px",
              backgroundColor: "white",
              borderRadius: "8px",
              minHeight: "80vh",
            }}
          >
            <TabPanel value="GRN_SUMMARY">
              <GRNTable />
            </TabPanel>
            <TabPanel value="GDN_SUMMARY">
              <GDNTable />
            </TabPanel>
            <TabPanel value="STOCK_SUMMARY">
              <StockSummaryTable />
            </TabPanel>
            <TabPanel value="STOCK_AGEING">
              <StockAging />
            </TabPanel>
            <TabPanel value="STOCK_LEDGER">
              <StockLedger />
            </TabPanel>
            <TabPanel value="STOCK_MOVEMENT">
              <StockMovement />
            </TabPanel>
            <TabPanel value="STOCK_LIVE_STATUS">
              <StockLiveStatusTable />
            </TabPanel>
            <TabPanel value="ORDER_TRACKING_REPORT">
              <OrderTrackingReportTable />
            </TabPanel>
            <TabPanel value="STOCK_MOVEMENT_REPORT">
              <StockMovementReportTable />
            </TabPanel>
            <TabPanel value="SKU_LIVE_TRACKING_STATUS">
              <SKULiveTrackingStatusTable />
            </TabPanel>
            <TabPanel value="PURCHASE_ORDER_REPORT">
              <PurchaseOrderReportTable />
            </TabPanel>
          </Col>
        </TabContext>
      </Row>
    </div>
  );
};

export default WMS;
