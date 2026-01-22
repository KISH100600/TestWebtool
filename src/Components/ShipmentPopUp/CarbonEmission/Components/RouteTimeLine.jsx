import { Box, Divider, Typography } from "@mui/material";
import { Card } from "antd";
import TransportIcon from "../../TransportIcon";
import RouteCss from "./LegLevelBreakdown.module.css";

const RouteTimeline = ({ transportChainElements = [] }) => {
  return (
    <Card
      title="Route"
      style={{ marginBottom: "2vh" }}
      headStyle={{ backgroundColor: "#f8fafc" }}
    >
      <Box
        className={RouteCss["routeContainer"]}
        sx={{
          overflowX: "auto",
          whiteSpace: "nowrap",
          paddingBottom: 1,
          "&::-webkit-scrollbar": {
            height: 6,
          },
          "&::-webkit-scrollbar-thumb": {
            backgroundColor: "#334155",
            borderRadius: 4,
          },
          "&::-webkit-scrollbar-track": {
            backgroundColor: "#f1f5f9",
          },
        }}
      >
        <Box
          display="flex"
          alignItems="center"
          justifyContent={"start"}
          // flexWrap="nowrap"
        >
          {transportChainElements.map((leg, index) => {
            if (leg.type === "leg") {
              return (
                <Box
                  key={index}
                  display="flex"
                  alignItems="center"
                  mr={2}
                  ml={index === 0 ? 2 : 0}
                >
                  <Box textAlign="center" mr={2}>
                    <Typography fontWeight="bold">{leg.from.city}</Typography>
                    {leg.from.region && (
                      <Typography variant="caption" color="text.secondary">
                        {leg.from.region}
                      </Typography>
                    )}
                  </Box>
                  <Box display="flex" alignItems="center" mr={2}>
                    <Divider
                      sx={{ width: 30, border: "1px dashed black", mr: 1 }}
                    />
                    <div className="d-flex flex-column align-items-center justify-content-center">
                      <TransportIcon mode={leg.mode} color="#2563eb" />
                      <Typography
                        fontWeight="bold"
                        fontSize="13px"
                        sx={{ textTransform: "capitalize" }}
                      >
                        {leg.mode.toUpperCase()}
                      </Typography>
                    </div>
                    <Divider
                      sx={{ width: 30, border: "1px dashed black", ml: 1 }}
                    />
                  </Box>
                  <Box textAlign="center" mr={2}>
                    <Typography fontWeight="bold">{leg.to.city}</Typography>
                    {leg.to.region && (
                      <Typography variant="caption" color="text.secondary">
                        {leg.to.region}
                      </Typography>
                    )}
                  </Box>
                </Box>
              );
            } else if (leg.type === "hub") {
              return (
                <Box display="flex" alignItems="center" mr={2}>
                  <Divider
                    sx={{ width: 30, border: "1px dashed black", mr: 1 }}
                  />
                  <div className="d-flex flex-column align-items-center justify-content-center">
                    <TransportIcon
                      mode="Hub"
                      fontSize="small"
                      color="success"
                    />
                    <Typography
                      fontWeight="bold"
                      fontSize="13px"
                      sx={{ textTransform: "capitalize" }}
                    >
                      HUB
                    </Typography>
                  </div>
                  <Divider
                    sx={{ width: 30, border: "1px dashed black", ml: 1 }}
                  />
                </Box>
              );
            }
          })}
        </Box>
      </Box>
    </Card>
  );
};

export default RouteTimeline;
