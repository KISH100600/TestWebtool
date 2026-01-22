import { Col } from "antd";
import React, { useEffect, useState } from "react";
import FilterableTable from "../../../../Components/FilterableTable/FilterableTable";
import { useDispatch, useSelector } from "react-redux";
import {
  changeStockAgingHeader,
  GetStockAging,
  ResetStockAging,
} from "../../../../Redux/Actions/WMSAction";
import dayjs from "dayjs";
import moment from "moment";
const StockAging = () => {
  const [fromDate, setFromDate] = useState(
    moment(new Date()).subtract(30, "days").format("YYYY-MM-DD")
  );
  const [toDate, setToDate] = useState(moment(new Date()).format("YYYY-MM-DD"));
  const { stockAgingData, stockAgingHeaderData } = useSelector((state) => state.WMS);
  const dispatch = useDispatch();

  useEffect(() => {
    getData(fromDate, toDate);
    return () => {
      dispatch(ResetStockAging());
    };
  }, []);
  const getData = (fromDate, toDate) => {
    dispatch(GetStockAging({ fromDate, toDate }));
  };
  console.log(stockAgingData);
  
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
          tableBodyData={stockAgingData}
          displayHeaders={stockAgingHeaderData}
          changeHeader={(val) => dispatch(changeStockAgingHeader(val))}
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

export default StockAging;
