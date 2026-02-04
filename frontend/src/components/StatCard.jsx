import React from "react";

const StatCard = ({ title, value, unit }) => {
  return (
    <div
      style={{
        border: "1px solid #ddd",
        borderRadius: "8px",
        padding: "20px",
        minWidth: "200px"
      }}
    >
      <h4 style={{ margin: 0, color: "#555" }}>{title}</h4>
      <h2 style={{ margin: "10px 0" }}>
        {value} <span style={{ fontSize: "14px" }}>{unit}</span>
      </h2>
    </div>
  );
};

export default StatCard;
