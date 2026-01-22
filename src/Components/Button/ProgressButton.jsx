import { Button, CircularProgress, Typography } from "@mui/material";
import ProgressButtonCss from "./ProgressButton.module.css";
import { useSelector } from "react-redux";

const ProgressButton = ({
  label,
  loadingStatus,
  onClick,
  size,
  color,
  type,
  icon,
  fullWidth,
  disabled,
}) => {
  const { themeDetails } = useSelector((state) => state.Theme);

  return (
    <Button
      className={ProgressButtonCss["logbtn"]}
      type={type}
      onClick={onClick}
      disabled={loadingStatus || disabled}
      style={{
        background: disabled ? "grey" : themeDetails.buttonColor,
        width: fullWidth ? "100%" : "70%",
      }}
    >
      <Typography style={{ color, textTransform: "none" }}>
        {icon ? icon : null}
        {label}
      </Typography>
      {loadingStatus ? (
        <>
          <CircularProgress size={size} style={{ color, marginLeft: "10px" }} />
        </>
      ) : null}
    </Button>
  );
};

export default ProgressButton;
