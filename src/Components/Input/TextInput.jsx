import { TextField } from "@mui/material";
import React from "react";

const TextInput = ({ value, setValue, label }) => {
  return (
    <TextField
      id="outlined-basic"
      label={label}
      onChange={(event) => {
        setValue(event.target.value);
      }}
      variant="outlined"
      value={value}
      size="small"
      style={{ width: "100%" }}
    />
  );
};

export default TextInput;
