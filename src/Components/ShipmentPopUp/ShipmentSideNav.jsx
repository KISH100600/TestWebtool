import { Grid, Typography } from "@mui/material";
import React, { useState } from "react";
import ShipmentNavCard from "./ShipmentNavCard";

const ShipmentSideNav = ({ selectedBookingData, setSelectedShipment }) => {
  const [selected, setSelected] = useState(0);

  return (
    <>
      <Grid container>
        <Typography
          sx={{
            textDecoration: "underline",
            textAlign: "center",
            width: "100%",
            fontWeight: "bold",
            textDecorationColor: "#F01E1E",
          }}
          variant={"h6"}
        >
          Shipments
        </Typography>
      </Grid>
      <Grid container spacing={1} sx={{ mt: 2 }}>
        {selectedBookingData.map((item, index) => (
          <Grid key={index} size={12}>
            <ShipmentNavCard
              key={index}
              item={item}
              setShipmentData={setSelectedShipment}
              index={index}
              selected={selected}
              setSelected={setSelected}
            />
          </Grid>
        ))}
      </Grid>
    </>
  );
};

export default React.memo(ShipmentSideNav);
