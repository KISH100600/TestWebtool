import { Typography } from "@mui/material";
import RouteTimeline from "./Components/RouteTimeLine";
import TotalEmission from "./Components/TotalEmission";
import LegLevelBreakdown from "./Components/LegLevelBreakdown";
import OverallEmission from "./Components/OverallEmission";

const CarbonEmissionSummary = ({ co2eSummary }) => {
  if (!co2eSummary) {
    return (
      <Typography variant="body2" color="text.secondary">
        No carbon emission data available.
      </Typography>
    );
  }

  const { co2e, transportChainElements } = co2eSummary;

  return (
    <>
      <TotalEmission co2e={co2e} />
      <RouteTimeline transportChainElements={transportChainElements} />
      <LegLevelBreakdown transportChainElements={transportChainElements} />
      <OverallEmission co2e={co2e} />
      <Typography fontWeight="bold" sx={{ mt: "2vh" }}>
        Compared to average shipment emissions for this route, this shipment is
        lower than average.
      </Typography>
    </>
  );
};

export default CarbonEmissionSummary;
