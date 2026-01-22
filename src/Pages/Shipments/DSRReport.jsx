import { Col, Row } from "antd";
import { useEffect, useState } from "react";
import { ButtonFade, DSRButtonActive, ScheduleSVG } from "../../assets";
import ScheduleDsrModal from "../../Components/Shipments/DsrReportModal/ScheduleDsrModal";
import { Link, Tooltip } from "@mui/material";
import { useDispatch, useSelector } from "react-redux";
import { DsrReportRequest } from "../../Redux/Actions/DsrReportAction";
import FilterableTable from "../../Components/FilterableTable/FilterableTable";
import {
  SaveDsrReqeust,
  resetDSRData,
} from "../../Redux/Actions/SaveDsrAction";
import { Link as RouterLink } from "react-router";

const DSRReport = () => {
  const dispatch = useDispatch();
  const [schedulemodal, setSchedulemodal] = useState(false);
  const [filterDays, setFilterDays] = useState(30);
  const { dsrData, dsrHeaderData, loading } = useSelector(
    (state) => state.DsrReport
  );
  const dsrScreen = location.pathname.split("/")[2] == "dsr";
  const { dsrAuth } = useSelector((state) => state.Login);
  const getDSRData = (days) => {
    dispatch(DsrReportRequest({ filterDays: days }));
  };
  useEffect(() => {
    console.log(dsrScreen, dsrAuth);

    if ((dsrScreen && dsrAuth) || !dsrScreen) getDSRData(filterDays);

    return () => {
      dispatch(resetDSRData());
    };
  }, [dsrAuth]);
  const handleSaveDsrColumns = (columns) => {
    dispatch(
      SaveDsrReqeust(
        columns.filter((item) => item.status).map((item) => item.key)
      )
    );
  };
  return (
    <div style={{ display: "flex", justifyContent: "center", width: "100%" }}>
      <div
        style={{
          width: "100%",
          backgroundColor: "rgb(248, 250, 252)",
          marginTop: "2vh",
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "center",
            width: "100%",
            minHeight: "90vh",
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
                        className="d-flex  mr-2"
                        style={{ marginRight: "1vw" }}
                      >
                        <Tooltip title="Auto Scheduler">
                          <button
                            className="btn btn-none p-0"
                            onClick={() => setSchedulemodal(true)}
                          >
                            <img
                              src={ScheduleSVG}
                              alt="img"
                              className="me-1"
                              style={{ width: "3vh", height: "3vh" }}
                            />
                          </button>
                        </Tooltip>
                      </div>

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
                            <Link
                              component={RouterLink}
                              className="btn btn-none p-0"
                              to={"/NXT/shipments"}
                            >
                              <img src={ButtonFade} />
                            </Link>
                          </Tooltip>
                        </div>
                        <div
                          style={{
                            alignSelf: "center",
                            width: "32px",
                            height: "32px",
                          }}
                        >
                          <Tooltip title="DSR Report">
                            <button className="btn btn-none p-0">
                              <img src={DSRButtonActive} />
                            </button>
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
                    maxWidth: "100%",
                    overflow: "hidden",
                  }}
                >
                  <div style={{ padding: "2vw" }}>
                    {!loading ? (
                      <FilterableTable
                        tableBodyData={dsrData}
                        displayHeaders={dsrHeaderData}
                        getData={getDSRData}
                        exportOption={true}
                        fileName={"dsrReport"}
                        changeHeader={handleSaveDsrColumns}
                        durationPicker={true}
                        selectedDuration={filterDays}
                        showSave={handleSaveDsrColumns}
                        setSelectedDuration={setFilterDays}
                      />
                    ) : null}
                  </div>
                </Col>
              </Row>
            </div>
          </div>
          <ScheduleDsrModal
            open={schedulemodal}
            close={() => setSchedulemodal(false)}
            setSchedulemodal={setSchedulemodal}
          />
        </div>
      </div>
    </div>
  );
};

export default DSRReport;
