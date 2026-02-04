import React, { useEffect, useState } from "react";
import StatCard from "../components/StatCard";
import AlertBanner from "../components/AlertBanner";
import ForecastChart from "../components/ForecastChart";
import axios from "axios";

const Dashboard = () => {
  const [forecastData, setForecastData] = useState([]);
  const [alertLevel, setAlertLevel] = useState("Safe");
  const [storage, setStorage] = useState("0");

  useEffect(() => {
    axios
      .post("http://localhost:5000/api/predict", {
        start_date: "2025-01-01"
      })
      .then((res) => {
        setForecastData(res.data.data);
        setAlertLevel(res.data.alert.level);
        setStorage(res.data.data[0].tmc.toFixed(2));
      })
      .catch((err) => {
        console.error("API error:", err);
      });
  }, []);

  return (
    <div style={{ padding: "30px", fontFamily: "Arial" }}>
      <h1>Water Resource Monitoring Dashboard</h1>

      <AlertBanner level={alertLevel} />

      <div
        style={{
          display: "flex",
          gap: "20px",
          marginBottom: "30px"
        }}
      >
        <StatCard title="Reservoir" value="Meghadrigedda" unit="" />
        <StatCard title="Predicted Storage" value={storage} unit="TMC" />
        <StatCard title="Forecast Period" value="20" unit="Years" />
      </div>

      {forecastData.length > 0 && (
        <>
          <h2>20-Year Water Forecast</h2>
          <ForecastChart data={forecastData} />
        </>
      )}
    </div>
  );
};

export default Dashboard;
