import { Tooltip } from "antd";
import React from "react";

const TruncateText = ({ text = "", length = 20, unit }) => {
  const truncated = text && text.length > length;
  const displayText = truncated ? text.slice(0, length) + "…" : text || "--";

  const textNode = (
    <p
      className="m-0"
      style={{
        color: "#181E25",
        whiteSpace: "nowrap",
        overflow: "hidden",
        textOverflow: "ellipsis",
      }}
    >
      {displayText}
      {unit && (
        <span
          style={{
            color: "#181E25",
            whiteSpace: "nowrap",
            overflow: "hidden",
            marginLeft: "4px",
          }}
        >
          {unit}
        </span>
      )}
    </p>
  );

  return truncated ? (
    <Tooltip title={text} placement="topLeft" zIndex={9999}>
      {textNode}
    </Tooltip>
  ) : (
    textNode
  );
};

export default React.memo(TruncateText);
