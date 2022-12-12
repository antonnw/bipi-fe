/* eslint-disable jsx-a11y/anchor-is-valid */
import { useState } from "react";
import { CardArticleHorizontal, FilterArticle } from "../components";
import { Button } from "../components/Button";
import "./style.css";
import CanvasJSReact from "../canvasjs/canvasjs.react";
var CanvasJS = CanvasJSReact.CanvasJS;
var CanvasJSChart = CanvasJSReact.CanvasJSChart;

export function Statistic() {
  const [activeCategory, setActiveCategory] = useState("Account");
  const [view, setView] = useState("false");

  const state = {
    labels: ["January", "February", "March", "April", "May"],
    datasets: [
      {
        label: "Rainfall",
        backgroundColor: "rgba(75,192,192,1)",
        borderColor: "rgba(0,0,0,1)",
        borderWidth: 2,
        data: [65, 59, 80, 81, 56],
      },
    ],
  };
  const options = {
    animationEnabled: true,
    // exportEnabled: true,
    theme: "light2", //"light1", "dark1", "dark2"

    axisY: {
      includeZero: true,
    },
    data: [
      {
        type: "column", //change type to bar, line, area, pie, etc
        //indexLabel: "{y}", //Shows y value on all Data Points
        indexLabelFontColor: "#5A5757",
        // indexLabelPlacement: "outside",
        dataPoints: [
          { x: 10/23, y: 5 },
          { x: 10/30, y: 2 },
          { x: 11/6, y: 3 },
          { x: 11/13, y: 4, indexLabel: "Highest" },
        ],
      },
    ],
  };

  return (
    <div className="articles d-flex flex-column" style={{ marginTop: "6.5rem", gap: "4.5rem" }}>
      <div className="container d-flex flex-column gap-5">
        <h1 className="pt-3">Statistic</h1>

        <div className="d-flex flex-wrap justify-content-between align-items-center gap-2 " style={{ borderBottom: "1px black solid" }}>
          <div className="d-flex flex-wrap gap-4">
            {["(4) View", "(3) Reads", "(3) Likes", "(3) Comments"].map((item, index) => (
              <div className={`p-3 ${activeCategory === item && "border-bottom-blue"}`}>
                <a href="#" onClick={() => setActiveCategory(item)} className={`text-black text-decoration-none ${activeCategory === item && "text-blue"}`} style={{ fontSize: "20px", color: "black" }}>
                  {item}
                </a>
              </div>
            ))}
          </div>
        </div>
        <div style={{ width: "700px" }}>
          <div>
            <CanvasJSChart
              options={options}
              /* onRef={ref => this.chart = ref} */
            />
            {/*You can get reference to the chart instance as shown above using onRef. This allows you to access all chart properties and methods*/}
          </div>
        </div>
        <div className="row g-4 justify-content-between">
          <div className="col-sm-12 col-md-7">
            <table className="table">
              <thead>
                <tr>
                  <th scope="col"></th>
                  <th scope="col">View</th>
                  <th scope="col">Reads</th>
                  <th scope="col">Likes</th>
                  <th scope="col">Comments</th>
                </tr>
              </thead>
              <tbody>
                <tr className="text-center">
                  <th className="text-start" scope="row">
                    Taste the World in One City: Cleveland <br /> <small className="fw-light">Published on Nov 18 . 5 min read </small>
                  </th>
                  <td>2</td>
                  <td>4</td>
                  <td>1</td>
                  <td>4</td>
                </tr>
                <tr className="text-center">
                  <th className="text-start" scope="row">
                    Taste the World in One City: Cleveland <br /> <small className="fw-light">Published on Nov 18 . 5 min read </small>
                  </th>
                  <td>2</td>
                  <td>4</td>
                  <td>1</td>
                  <td>4</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
