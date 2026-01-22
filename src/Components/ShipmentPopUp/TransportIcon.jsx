import { LuTruck, LuShip } from "react-icons/lu";
import { MdFlight } from "react-icons/md";
import { MdOutlineDirectionsRailway } from "react-icons/md";
import RadioButtonCheckedIcon from "@mui/icons-material/RadioButtonChecked";
import { PiAirplaneTakeoffLight } from "react-icons/pi";

const TransportIcon = ({ mode, size = 18, color = "#343a40", fontSize }) => {
  const iconMap = {
    truck: <LuTruck size={size} color={color} />,
    vessel: <LuShip size={size} color={color} />,
    sea: <LuShip size={size} color={color} />,
    air: <MdFlight size={size} color={color} />,
    rail: <MdOutlineDirectionsRailway size={size} color={color} />,
    Hub: <RadioButtonCheckedIcon size={size} color={color} fontSize={fontSize} />,
    Air: <PiAirplaneTakeoffLight size={size} color={color} />,
  };

  return iconMap[mode] || null;
};

export default TransportIcon;
