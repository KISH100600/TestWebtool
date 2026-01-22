import "./POMS.css";
import { Col, Row } from "antd";
import { ButtonDSRIcon, ButtonTextIcon } from "../../assets";

const POMSDSR = ({ setShowDSR }) => {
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
            <Col
              span={24}
              style={{ backgroundColor: "#F8FAFC", borderRadius: "8px" }}
            >
              <Row justify="between" style={{ height: "8vh" }}>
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
              style={{ backgroundColor: "#FFFFFF", borderRadius: "8px" }}
            >
              <h1>DSR Report</h1>
            </Col>
          </Row>
        </div>
      </div>
    </div>
  );
};

export default POMSDSR;
