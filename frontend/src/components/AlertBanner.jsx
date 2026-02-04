import React from "react";

const AlertBanner = ({ level }) => {
  const colors = {
    Safe: "#d4edda",
    Warning: "#fff3cd",
    Critical: "#f8d7da"
  };

  return (
    <div
      style={{
        backgroundColor: colors[level],
        padding: "15px",
        borderRadius: "6px",
        marginBottom: "20px",
        fontWeight: "bold"
      }}
    >
      Reservoir Status: {level}
    </div>
  );
};

export default AlertBanner;
