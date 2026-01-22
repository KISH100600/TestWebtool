import { Col } from "antd";
import { useEffect, useState } from "react";
import FilterableTable from "../../../../Components/FilterableTable/FilterableTable";
import { useDispatch, useSelector } from "react-redux";
import {
  changeGdnHeader,
  GetGDNSummary,
  ResetGDNSummary,
} from "../../../../Redux/Actions/WMSAction";
import dayjs from "dayjs";
import moment from "moment";

const PurchaseOrderReportTable = () => {
  const [fromDate, setFromDate] = useState(
    moment(new Date()).subtract(30, "days").format("YYYY-MM-DD")
  );
  const [toDate, setToDate] = useState(moment(new Date()).format("YYYY-MM-DD"));
  const { gdnSummaryData, gdnHeaderData } = useSelector((state) => state.WMS);
  const dispatch = useDispatch();

  useEffect(() => {
    getData(fromDate, toDate);

    return () => {
      dispatch(ResetGDNSummary());
    };
  }, []);
  const getData = (fromDate, toDate) => {
    dispatch(GetGDNSummary({ fromDate, toDate }));
  };
  return (
    <div>
      <Col
        span={24}
        style={{
          // padding: "20px",
          backgroundColor: "white",
          borderRadius: "8px",
          overflow: "hidden",
        }}
      >
        <FilterableTable
          tableBodyData={[
            {
              warehouse: "Chennai",
              date: "2025-10-28",
              poNumber: "PO1001",
              orderedQty: 500,
              status: "PO Completed",
            },
            {
              warehouse: "Chennai",
              date: "2025-10-28",
              poNumber: "PO1001",
              orderedQty: 350,
              status: "Pending",
            },
            {
              warehouse: "Chennai",
              date: "-",
              poNumber: "-",
              orderedQty: 850,
              status: "-",
            },
          ]}
          displayHeaders={[
            { label: "Warehouse", key: "warehouse", status: true },
            { label: "Date", key: "date", status: true },
            { label: "PO Number", key: "poNumber", status: true },
            { label: "Ordered Quantity", key: "orderedQty", status: true },
            { label: "Status", key: "status", status: true },
          ]}
          changeHeader={(val) => dispatch(changeGdnHeader(val))}
          rangePicker={true}
          startDate={dayjs(fromDate)}
          endDate={dayjs(toDate)}
          exportOption={true}
          fileName={"GDNSummary"}
          getData={getData}
          setStartDate={setFromDate}
          setEndDate={setToDate}
          exportPdf
          showSave={true}
        />
      </Col>
    </div>
  );
};

export default PurchaseOrderReportTable;
