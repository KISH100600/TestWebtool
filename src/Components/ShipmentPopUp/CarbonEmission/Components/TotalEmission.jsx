import { Box, Typography, Paper, LinearProgress } from "@mui/material";
import { Tooltip } from "antd";
import { IoIosInformationCircleOutline } from "react-icons/io";

const TotalEmission = ({ co2e }) => {
  // const getPercentage = (value) => {
  //   return Math.round(((value * 1000) / co2e["total"]) * 100);
  // };
  return (
    <Box sx={{ mb: "2vh" }}>
      <Paper
        elevation={0}
        sx={{
          display: "flex",
          justifyContent: "space-between",
          p: 3,
          borderRadius: 2,
          mb: 2,
          background: "#f3f5f7",
        }}
      >
        <Box sx={{ width: "70%" }}>
          <Typography fontWeight="bold" my={0.5}>
            Total Emission
          </Typography>
          <Typography variant="h4" fontWeight="bold" color="#243642" my={1}>
            {co2e["total"] / 1000} kg CO₂e
          </Typography>
          {/* <Typography variant="body2" color="text.secondary">
            Weight: 218.84 kg
          </Typography> */}
        </Box>
        <Box
          sx={{
            width: "30%",
          }}
        >
          <Typography fontWeight="bold" my={0.5}>
            Intensity
            <Tooltip
              placement={"bottom"}
              styles={{ root: { zIndex: "9999", cursor: "pointer" } }}
              title="Carbon intensity measures emissions per kilometer traveled"
            >
              <IoIosInformationCircleOutline className="float-end" size={14} />
            </Tooltip>
          </Typography>
          {/* <LinearProgress
            variant="determinate"
            value={getPercentage(co2e["intensity"])}
            sx={{
              height: 10,
              borderRadius: 5,
              backgroundColor: "#ddd",
              "& .MuiLinearProgress-bar": {
                backgroundColor: "red",
              },
            }}
          /> */}
          <Typography fontWeight="bolder" color="#354F64" my={1}>
            {co2e["intensity"]} kg CO₂e/km
          </Typography>
          <Typography variant="caption" color="text.secondary">
            Carbon intensity measures emissions per kilometer travelled
          </Typography>
        </Box>
      </Paper>
    </Box>
  );
};

export default TotalEmission;
