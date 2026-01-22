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

const StockMovementReportTable = () => {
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
              date: "2025-10-28",
              warehouse: "Chennai",
              skuCode: "373031",
              openingStock: 180,
              inwardStock: 40,
              outwardStock: 30,
              closingStock: 190,
            },
          ]}
          displayHeaders={[
            { label: "Date", key: "date", status: true },
            { label: "Warehouse", key: "warehouse", status: true },
            { label: "SKU code", key: "skuCode", status: true },
            { label: "Opening Stock", key: "openingStock", status: true },
            { label: "Inward Stock", key: "inwardStock", status: true },
            { label: "Outward Stock", key: "outwardStock", status: true },
            { label: "Closing Stock", key: "closingStock", status: true },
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

export default StockMovementReportTable;
