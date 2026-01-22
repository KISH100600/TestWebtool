import { IconButton } from "@mui/material";
import ExpandLessIcon from "@mui/icons-material/ExpandLess";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import { useCallback } from "react";

export const SortableHeader = ({ col, setFilteredData, filteredData }) => {
  const handleSort = useCallback(
    (col) => {
      const sorted = [...filteredData].sort((a, b) => {
        const valA = a[col];
        const valB = b[col];

        if (!isNaN(valA) && !isNaN(valB)) {
          return valA - valB;
        }
        return valA > valB ? 1 : -1;
      });

      setFilteredData(sorted);
    },
    [filteredData, setFilteredData]
  );

  const handleSortDown = useCallback(
    (col) => {
      const sorted = [...filteredData].sort((a, b) => {
        const valA = a[col];
        const valB = b[col];
        if (!isNaN(valA) && !isNaN(valB)) {
          return valB - valA;
        }
        return valA < valB ? 1 : -1;
      });
      setFilteredData(sorted);
    },
    [filteredData, setFilteredData]
  );

  return (
    <div>
      <div className="d-flex sorticon" style={{ flexDirection: "column" }}>
        <IconButton
          onClick={() => {
            handleSort(col, "asc");
          }}
          className="p-0"
        >
          <ExpandLessIcon className="sortup" />
        </IconButton>
        <IconButton
          onClick={() => {
            handleSortDown(col, "desc");
          }}
          className="p-0"
        >
          <ExpandMoreIcon className="sortdown" />
        </IconButton>
      </div>
    </div>
  );
};
