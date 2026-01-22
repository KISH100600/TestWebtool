import { useEffect, useState } from "react";
import FilterableTable from "../../../../Components/FilterableTable/FilterableTable";
import { useDispatch, useSelector } from "react-redux";
import { Col } from "antd";
import {
  changeStockHeader,
  GetStockSummary,
  ResetStockSummary,
} from "../../../../Redux/Actions/WMSAction";
import dayjs from "dayjs";
import moment from "moment";

const StockSummaryTable = () => {
  const [fromDate, setFromDate] = useState(
    moment(new Date()).subtract(30, "days").format("YYYY-MM-DD")
  );
  const [toDate, setToDate] = useState(moment(new Date()).format("YYYY-MM-DD"));
  const { stockSummaryData, stockHeaderData } = useSelector(
    (state) => state.WMS
  );
  const dispatch = useDispatch();

  useEffect(() => {
    getData(fromDate, toDate);
    return () => {
      dispatch(ResetStockSummary());
    };
  }, []);
  const getData = (fromDate, toDate) => {
    dispatch(GetStockSummary({ fromDate, toDate }));
  };
  return (
    <div>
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
            tableBodyData={stockSummaryData}
            displayHeaders={stockHeaderData}
            changeHeader={(val) => dispatch(changeStockHeader(val))}
            rangePicker={true}
            startDate={dayjs(fromDate)}
            endDate={dayjs(toDate)}
            exportOption={true}
            fileName={"StockSummary"}
            setStartDate={setFromDate}
            setEndDate={setToDate}
            getData={getData}
            exportPdf
            showSave={true}
          />
        </Col>
      </div>
    </div>
  );
};

export default StockSummaryTable;
