import { Grid } from "@mui/material";
import React from "react";
import FilterableTable from "./FilterableTable";

const FilterableTableAccordion = ({
  headerInfo,
  bodyData,
  indexKey,
  tableTitle,
  setSelectedAccordionParent,
  showClose,
  displayModal,
}) => {
  return (
    <div id={indexKey} style={{ width: "100%" }}>
      <Grid
        container
        size={12}
        sx={{
          border: "1px solid #aaa9a9",
          borderRadius: "5px",
          overflow: "hidden",
          display: "flex",
          justifyContent: "center",
        }}
      >
        <div style={{ width: "98%" }}>
          <FilterableTable
            tableBodyData={bodyData}
            displayHeaders={headerInfo}
            //   changeHeader={(val) => displatch(changeGrnHeader(val))}
            exportOption={true}
            fileName={tableTitle}
            displayModal={displayModal}
            hideSaveOption={true}
            hideShowMore
            hideHeader={true}
            hideSearchBar
            tableTitle={tableTitle}
            setSelectedAccordionParent={setSelectedAccordionParent}
            showClose={showClose}
          />
        </div>
      </Grid>
    </div>
  );
};

export default FilterableTableAccordion;
