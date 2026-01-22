import { Box, Grid, Paper, Typography } from "@mui/material";
import { Card } from "antd";

const OverallEmission = ({ co2e }) => {
  const getPercentage = (value) => {
    return Math.round((value / co2e["total"]) * 100) + "%";
  };
  return (
    <Card
      title="Overall Emission Breakdown"
      style={{ marginBottom: "2vh" }}
      headStyle={{ backgroundColor: "#f8fafc" }}
    >
      <Paper
        elevation={0}
        sx={{
          display: "flex",
          justifyContent: "space-between",
          px: 3,
          borderRadius: 2,
          mb: 2,
          gap: 2,
        }}
      >
        <Box
          sx={{
            background: "linear-gradient(to bottom right, #eff6ff, #dbeafe)",
            px: 3,
            py: 2,
            border: "1px solid #bfdbfe",
            borderRadius: 2,
            width: "50%",
          }}
        >
          <Grid container size={12}>
            <Grid size={8}>
              <Typography fontWeight="bold" mb={0.5}>
                Tank-to-Wheel (TTW)
              </Typography>
              <Typography fontWeight="bolder" mb={1}>
                {co2e["ttw"] / 1000} kg
              </Typography>
            </Grid>
            <Grid size={4}>
              <Typography fontWeight="bold" fontSize={32} align="end">
                {getPercentage(co2e["ttw"])}
              </Typography>
            </Grid>
          </Grid>
          <Typography variant="caption" color="text.secondary">
            Emissions produced during actual transport operations.
          </Typography>
        </Box>
        <Box
          sx={{
            background: "linear-gradient(to bottom right, #fff7ed, #ffedd5)",
            px: 3,
            py: 2,
            border: "1px solid #fed7aa",
            borderRadius: 2,
            width: "50%",
          }}
        >
          <Grid container size={12}>
            <Grid size={8}>
              <Typography fontWeight="bold" mb={0.5}>
                Wheel-to-Tank (WTT)
              </Typography>
              <Typography fontWeight="bolder" mb={1}>
                {co2e["wtt"] / 1000} kg
              </Typography>
            </Grid>
            <Grid size={4}>
              <Typography fontWeight="bold" fontSize={32} align="end">
                {getPercentage(co2e["wtt"])}
              </Typography>
            </Grid>
          </Grid>
          <Typography variant="caption" color="text.secondary">
            Emissions from fuel extraction, refining, and distribution.
          </Typography>
        </Box>
      </Paper>
    </Card>
  );
};

export default OverallEmission;
