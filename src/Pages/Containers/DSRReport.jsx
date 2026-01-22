import { Col, Row } from "antd";
import { useEffect, useState } from "react";
import { ButtonFade, DSRButtonActive, ScheduleSVG } from "../../assets";
// import ScheduleDsrModal from "../../Components/DailyReport/DailyReportModal/ScheduleDsrModal";
import { Tooltip } from "@mui/material";
import { useDispatch, useSelector } from "react-redux";
import { setShowText } from "../../Redux/Actions/GlobalActions";
import { DsrReportRequest } from "../../Redux/Actions/DsrReportAction";
import FilterableTable from "../../Components/FilterableTable/FilterableTable";
import { SaveDsrReqeust } from "../../Redux/Actions/SaveDsrAction";

const DSRReport = () => {
  const dispatch = useDispatch();
  const [schedulemodal, setSchedulemodal] = useState(false);
  // const exportExcel = () => {
  //   // Prepare data based on selected column order
  //   const excelData = DsrReportData?.data?.map((row) => {
  //     const orderedRow = {};
  //     selectedColumns.forEach((col) => {
  //       orderedRow[col] = row[col]; // Add data in the order of selected columns
  //     });
  //     return orderedRow;
  //   });

  //   import("xlsx").then((xlsx) => {
  //     const worksheet = xlsx.utils.json_to_sheet(excelData);
  //     const workbook = { Sheets: { data: worksheet }, SheetNames: ["data"] };
  //     const excelBuffer = xlsx.write(workbook, {
  //       bookType: "xlsx",
  //       type: "array",
  //     });

  //     saveAsExcelFile(excelBuffer, "download");
  //   });
  // };
  const { dsrData, dsrHeaderData } = useSelector((state) => state.DsrReport);
  const Profileusertoken = useSelector(
    (state) => state.ProfileData?.profileData?.usertoken
  );
  const getDSRData = () => {
    const payload = {
      sl_no: Profileusertoken,
      sorigin: "",
      sdest: "",
      sstatus: "",
      sshipper: "",
      sconsignee: "",
      sfrmdate: "",
      stodate: "",
      sshipmentby: "",
      simport_export: "",
      setafrmdate: "",
      setatodate: "",
    };
    dispatch(DsrReportRequest({ payload }));
  };
  useEffect(() => {
    getDSRData();
  }, []);

  const handleSaveDsrColumns = (columns) => {
    const payload = {
      sserialno: Profileusertoken,
      sselectcolumn: columns
        .filter((item) => item.status)
        .map((item) => item.key)
        .toString(),
      spresetname: "test2",
      spresetcol: "null",
      sftype: "new",
    };
    dispatch(SaveDsrReqeust({ payload }));
  };
  return (
    <div>
      <Row className="mt-3 border" style={{ borderRadius: "8px" }}>
        <Col
          span={24}
          style={{ backgroundColor: "#F8FAFC", borderRadius: "8px" }}
        >
          <Row justify="between" style={{ height: "57px" }}>
            <Col span={19}>
              <p
                style={{
                  fontWeight: "700",
                  fontSize: "28px",
                  lineHeight: "38px",
                  letterSpacing: "1%",
                  color: "#181E25",
                  marginBottom: "0px",
                  marginLeft: "2vw",
                  marginTop: "1vh",
                }}
              >
                Daily Status Report
              </p>
            </Col>
            <Col
              span={5}
              className="viewtab-col d-flex justify-content-end"
              style={{
                borderBottom: "1px solid #e7eaf0",
                height: "57px",
                float: "right",
                paddingRight: "1vw",
              }}
            >
              <div
                className="d-flex align-items-center mr-2"
                style={{ marginRight: "1vw" }}
              >
                <Tooltip title="Auto Scheduler">
                  <img
                    src={ScheduleSVG}
                    alt="img"
                    className="me-1"
                    role="button"
                    style={{ width: "18px", height: "15px" }}
                    onClick={() => setSchedulemodal(true)}
                  />
                </Tooltip>
                {/* <img
                  src={DownloadSVG}
                  alt="img"
                  className="me-1"
                  role="button"
                  style={{ width: "18px", height: "18px" }}
                  onClick={() => setSchedulemodal(true)}
                /> */}

                {/* <img
                    src={image2}
                    alt="img"
                    className="mx-1"
                    style={{ width: "12px", height: "13.5px" }}
                    role="button"
                    // onClick={handleDownloadDsr}
                    onClick={exportExcel}
                  />
                  <img
                    src={image3}
                    alt="img"
                    className="ms-1 me-3"
                    style={{
                      width: "12px",
                      height: "13.5px",
                      cursor: "pointer",
                    }}
                    onClick={handleSaveDsr}
                  /> */}
                {/* <Tooltip placement={"bottom"} title={"Export to Excel"}>
                  <IconButton size={"small"} onClick={exportExcel}>
                    <LuFileSpreadsheet size={18} color="grey" />
                  </IconButton>
                </Tooltip> */}
                {/* <Tooltip placement={"bottom"} title={"Export to PDF"}>
                  <IconButton size={"small"} onClick={null}>
                    <FaRegSave size={18} color="grey" />
                  </IconButton>
                </Tooltip> */}
              </div>

              <>
                <div
                  style={{
                    alignSelf: "center",
                    height: "32px",
                    width: "32px",
                  }}
                >
                  <img
                    src={ButtonFade}
                    style={{ cursor: "pointer" }}
                    onClick={() => dispatch(setShowText(false))}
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
                  <img src={DSRButtonActive} />
                </div>
              </>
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
          {dsrData.length ? (
            <div style={{ padding: "2vw" }}>
              <FilterableTable
                tableBodyData={dsrData}
                displayHeaders={
                  dsrData.length
                    ? Object.keys(dsrData[0]).map((headerItem) => ({
                        key: headerItem,
                        label: headerItem,
                        status: dsrHeaderData.includes(headerItem),
                      }))
                    : dsrHeaderData.map((headerItem) => ({
                        key: headerItem,
                        label: headerItem,
                        status: true,
                      }))
                }
                // changeHeader={(val) => displatch(changeGrnHeader(val))}
                // rangePicker={true}
                // startDate={dayjs(fromDate)}
                // endDate={dayjs(toDate)}
                exportOption={true}
                fileName={"dsrReport"}
                changeHeader={handleSaveDsrColumns}
              />
            </div>
          ) : null}
        </Col>
      </Row>

      {/* <ScheduleDsrModal
        open={schedulemodal}
        close={() => setSchedulemodal(false)}
        setSchedulemodal={setSchedulemodal}
      /> */}
    </div>
  );
};

export default DSRReport;
