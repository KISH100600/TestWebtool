import { Card } from "antd";
import {
  Table,
  TableHead,
  TableBody,
  TableRow,
  TableCell,
  TableContainer,
  Grid,
} from "@mui/material";
import TransportIcon from "../../TransportIcon";
import LegLevelBreakdownCss from "./LegLevelBreakdown.module.css";

const LegLevelBreakdown = ({ transportChainElements = [] }) => {
  return (
    <Card
      title="Leg Level CO₂ Breakdown"
      style={{ marginBottom: "2vh" }}
      headStyle={{ backgroundColor: "#f8fafc" }}
    >
      <TableContainer className={LegLevelBreakdownCss["legLevelTable"]}>
        <Table size="small">
          <TableHead>
            <TableRow>
              <TableCell>Leg #</TableCell>
              <TableCell>Route</TableCell>
              <TableCell>Mode</TableCell>
              <TableCell>CO₂e (kg)</TableCell>
              <TableCell>TTW (kg)</TableCell>
              <TableCell>WTT (kg)</TableCell>
              <TableCell>Intensity</TableCell>
              <TableCell>Trade Lane</TableCell>
              <TableCell>Data Type</TableCell>
              <TableCell>Model Used</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {transportChainElements.map((row, i) => (
              <>
                {row.type === "hub" ? (
                  <TableRow key={i} style={{ height: "48px" }}>
                    <TableCell>{i + 1}</TableCell>
                    <TableCell>{"-"}</TableCell>
                    <TableCell>
                      <Grid container>
                        <Grid size={3}>
                          <TransportIcon
                            mode={"Hub"}
                            size={"18px"}
                            fontSize={"small"}
                            color={"success"}
                          />
                        </Grid>
                        <Grid size={9}>
                          <span className="ms-2">{"Hub"}</span>
                        </Grid>
                      </Grid>
                    </TableCell>
                    <TableCell>{row.co2e.total / 1000}</TableCell>
                    <TableCell style={{ color: "#1d4ed8" }}>
                      {row.co2e.ttw / 1000}
                    </TableCell>
                    <TableCell style={{ color: "#c2410c" }}>
                      {row.co2e.wtt / 1000}
                    </TableCell>
                    <TableCell>{row.co2e.intensity}</TableCell>
                    <TableCell>{row.tradeLane}</TableCell>
                    <TableCell>
                      <span
                        style={{
                          backgroundColor:
                            row.properties.dataType === "default"
                              ? "#d7d8dbff"
                              : "#dcfce7",
                          color:
                            row.properties.dataType === "default"
                              ? "#111827"
                              : "#166534",
                          padding: "4px 16px",
                          borderRadius: "10px",
                          fontSize: "12px",
                          fontWeight: "700",
                        }}
                      >
                        {row.properties.dataType.toUpperCase()}
                      </span>
                    </TableCell>
                    <TableCell>{"-"}</TableCell>
                  </TableRow>
                ) : (
                  <TableRow key={i} style={{ height: "48px" }}>
                    <TableCell>{i + 1}</TableCell>
                    <TableCell>
                      {row.from.locode} → {row.to.locode}{" "}
                    </TableCell>
                    <TableCell>
                      <Grid container>
                        <Grid size={3}>
                          <TransportIcon
                            mode={row.mode}
                            size={"18px"}
                            color={"#2563eb"}
                          />
                        </Grid>
                        <Grid size={9}>
                          <span className="ms-2">{row.mode.toUpperCase()}</span>
                        </Grid>
                      </Grid>
                    </TableCell>
                    <TableCell>{row.co2e.total / 1000}</TableCell>
                    <TableCell style={{ color: "#1d4ed8" }}>
                      {row.co2e.ttw / 1000}
                    </TableCell>
                    <TableCell style={{ color: "#c2410c" }}>
                      {row.co2e.wtt / 1000}
                    </TableCell>
                    <TableCell>{row.co2e.intensity}</TableCell>
                    <TableCell>{row.tradeLane}</TableCell>
                    <TableCell>
                      <span
                        style={{
                          backgroundColor:
                            row.properties.dataType === "default"
                              ? "#d7d8dbff"
                              : "#dcfce7",
                          color:
                            row.properties.dataType === "default"
                              ? "#111827"
                              : "#166534",
                          padding: "4px 16px",
                          borderRadius: "10px",
                          fontSize: "12px",
                          fontWeight: "700",
                        }}
                      >
                        {row.properties.dataType.toUpperCase()}
                      </span>
                    </TableCell>
                    <TableCell>{row.properties.model.name}</TableCell>
                  </TableRow>
                )}
              </>
            ))}
          </TableBody>
        </Table>
      </TableContainer>
    </Card>
  );
};

export default LegLevelBreakdown;
