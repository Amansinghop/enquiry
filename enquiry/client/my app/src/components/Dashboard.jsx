import React, { useEffect, useState } from "react";
import "./../styles/main.css";
import ReportsServiceJs from "../service/ReportsService.js";

export default function Dashboard({ section }) {
  const [loading, setloading] = useState(true);
  const [report, setreport] = useState([]);

  const fetchdata = async () => {
    setloading(true);
    try {
      const response = await ReportsServiceJs.getInentorySummery().then(
        (res) => {
          setreport(res.data);
          console.log(res);
        }
      );
    } catch (e) {
      console.log("error aa gaya");
      console.log(e);
    } finally {
      setloading(false);
    }
  };
  useEffect(() => {
    fetchdata();
  }, []);
  console.log(report);

  return (
    <main className="dashboard">
      <div className="dashboard-header">
        <h1 className="page-title">
          {section === "dashboard"
            ? "Overview"
            : section.charAt(0).toUpperCase() + section.slice(1)}
        </h1>
      </div>

      <section className="grid">
        <div className="card">Total Product {report.totalProducts}</div>
        <div className="card">Total Quantity {report.totalQuantity}</div>
        <div className="card">Summary tile 3</div>
        <div className="card">Summary tile 4</div>
      </section>

      <section className="content">
        <div className="panel">
          <h3>Recent stock movements</h3>
          <p>Use API to fetch recent movements and show here.</p>
        </div>

        <div className="panel">
          <h3>Low stock alerts</h3>
          <p>Use API /reports or /inventory to populate this list.</p>
        </div>
      </section>
    </main>
  );
}
