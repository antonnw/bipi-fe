/* eslint-disable jsx-a11y/anchor-is-valid */
import { useState, useEffect, useMemo } from "react";
// import { HorizontalBar } from "../components";
import { Button } from "../components/Button";
import "./style.css";
import axios from "axios";
import React, { PureComponent } from "react";
import { PieChart, Pie, BarChart, Bar, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, Text } from "recharts";
import { Line, LineChart } from "recharts";
import { useParams } from "react-router-dom";
import styled from "styled-components";

const ButtonStats = styled.div`
  ${"" /* padding: 0.5vmax 1vmax; */}
  width: 180px;
  height: 150px
  color: black;
  border: 1px solid grey;
  border-radius: 7%;

  @media (max-width: 928px) {
    fontsize: 8px;
  }
`;

export function Statistic() {
  let xKey = "name";
  let yKey = "pv";
  const [activeCategory, setActiveCategory] = useState();
  const [view, setView] = useState("false");
  const [articles, setArticles] = useState([]);
  const [article, setArticle] = useState([]);

  const token = JSON.parse(localStorage.getItem("tokens")).data.access_token;
  useEffect(() => {
    async function fetchData() {
      axios.defaults.headers.common["Authorization"] = `Bearer ${token}`;
      // You can await here
      const response = await axios.get("http://localhost:3000/users/statistic/articles").then((response) => setArticles(response.data.data));
      return response;
    }
    fetchData();
  }, [token]);

  const dataInsight = [
    { time: "2018", view: 32, save: 40, like: 40, comments: 20 },
    { time: "2019", view: 12, save: 30, like: 10, comments: 30 },
    { time: "2020", view: 32, save: 50, like: 30, comments: 40 },
    { time: "2021", view: 22, save: 10, like: 50, comments: 20 },
    { time: "2022", view: 32, save: 20, like: 70, comments: 10 },
  ];

  const params = useParams();
  const queryParameters = new URLSearchParams(window.location.search);
  const id = queryParameters.get("id");
  useEffect(() => {
    async function fetchData() {
      axios.defaults.headers.common["Authorization"] = `Bearer ${token}`;
      // You can await here
      const response = await axios.get("http://localhost:3000/users/statistic/articles/" + id).then((response) => setArticle(response.data.data));
      return response;
    }
    fetchData();
  }, [token]);
  // console.log(article);
  // console.log(article);

  const dataGender = [
    { name: "woman", value: 400 },
    { name: "man", value: 300 },
  ];

  const COLORS = ["#457AA6", "#4AA0A2"];

  const RADIAN = Math.PI / 180;
  const renderCustomizedLabel = ({ cx, cy, midAngle, innerRadius, outerRadius, percent, index }) => {
    const radius = innerRadius + (outerRadius - innerRadius) * 0.5;
    const x = cx + radius * Math.cos(-midAngle * RADIAN);
    const y = cy + radius * Math.sin(-midAngle * RADIAN);

    return (
      <text x={x} y={y} fill="white" textAnchor={x > cx ? "start" : "end"} dominantBaseline="central">
        {`${(percent * 100).toFixed(0)}%`}
      </text>
    );
  };


  const blues = [["#457AA6"], ["#457AA6", "#E3EBF2"], ["#264F73", "#457AA6", "#E3EBF2"], ["#264F73", "#457AA6", "#A2BBD2", "#E3EBF2"], ["#1A334A", "#264F73", "#457AA6", "#A2BBD2", "#E3EBF2"]];

  const getColor = (length, index) => {
    if (length <= blues.length) {
      return blues[length - 1][index];
    }

    return blues[blues.length - 1][index % blues.length];
  };

  const data = [
    { name: "Page A", pv: 2840 },
    { name: "B", pv: 2510 },
    { name: "C", pv: 2300 },
    { name: "Page D", pv: 2000 },
    { name: "Zero", pv: 1200 },
    { name: "Hi", pv: 980 },
  ];

  const YAxisLeftTick = ({ y, payload: { value } }) => {
    return (
      <Text x={0} y={y} textAnchor="start" verticalAnchor="middle" scaleToFit>
        {value}
      </Text>
    );
  };

  let ctx;

  const measureText14HelveticaNeue = (text) => {
    if (!ctx) {
      ctx = document.createElement("canvas").getContext("2d");
      ctx.font = "14px 'Helvetica Neue";
    }

    return ctx.measureText(text).width;
  };

  const BAR_AXIS_SPACE = 10;

  const maxTextWidth = useMemo(
    () =>
      data.reduce((acc, cur) => {
        const value = cur[yKey];
        const width = measureText14HelveticaNeue(value.toLocaleString());
        if (width > acc) {
          return width;
        }
        return acc;
      }, 0),
    [data, yKey]
  );

  return (
    <div className="articles d-flex flex-column" style={{ marginTop: "6.5rem", gap: "4.5rem" }}>
      <div className="container d-flex flex-column gap-5">
        <h1 className="pt-3">Insight</h1>
        {id && <h3>{article.title}</h3>}
        <div className="row">
          <div style={{ width: "950px" }} className="pe-lg-4 col">
            <LineChart width={700} height={400} data={dataInsight}>
              {(activeCategory === undefined || activeCategory === "Views") && <Line type="monotone" dataKey="view" stroke="#2196F3" strokeWidth={3} />}
              {(activeCategory === undefined || activeCategory === "Reads") && <Line type="monotone" dataKey="save" stroke="#738" strokeWidth={3} />}
              {(activeCategory === undefined || activeCategory === "Likes") && <Line type="monotone" dataKey="like" stroke="#4bd183" strokeWidth={3} />}
              {(activeCategory === undefined || activeCategory === "Comments") && <Line type="monotone" dataKey="comments" stroke="#b37827" strokeWidth={3} />}
              <CartesianGrid stroke="#cccccc" />
              <XAxis dataKey="time" />
              <YAxis />
              <Tooltip />
              <Legend iconType="circle" />
            </LineChart>
          </div>
          <div className="col-md d-flex flex-wrap mt-0 pt-0 justify-content-between align-items-center ">
            <div className="d-flex flex-wrap gap-3 ">
              {["image", "Engagement", "Views", "Save", "Likes", "Comments"].map((item, index) => (
                <ButtonStats className={`p-3 ${activeCategory === item && "border-bottom-blue"}`}>
                  <a href="#" onClick={() => setActiveCategory(item)} className={`text-black text-decoration-none ${activeCategory === item && "text-blue "}`} style={{ fontSize: "1.2rem", color: "black" }}>
                    {item !== "image" && (
                      <>
                        <div className="d-flex justify-content-between">
                          <div style={{ fontSize: "2rem", textAlign: "center" }}>3000</div>
                          <span>
                            {item === "Views" && <i class="fa-regular fa-eye fa-xl pt-4 pe-2"></i>}
                            {item === "Save" && <i class="fa-regular fa-bookmark fa-xl pt-4 pe-2"></i>}
                            {item === "Likes" && <i class="fa-regular fa-heart fa-xl pt-4 pe-2"></i>}
                            {item === "Comments" && <i class="fa-regular fa-comments fa-xl pt-4 pe-2"></i>}
                          </span>
                        </div>
                        <div>{item}</div>
                      </>
                    )}
                    {item === "image" && <img src="https://source.unsplash.com/200x100?article" className="card-img-top" alt={article.imageCaption} />}
                  </a>
                </ButtonStats>
              ))}
            </div>
          </div>
        </div>
        {id && (
          <div className="row mt-5">
            <div className="col-md-8">
              <div id="carouselExampleDark" class="carousel carousel-dark slide" data-bs-ride="carousel">
                <div class="carousel-indicators">
                  <button type="button" data-bs-target="#carouselExampleDark" data-bs-slide-to="0" class="active" aria-current="true" aria-label="Slide 1"></button>
                  <button type="button" data-bs-target="#carouselExampleDark" data-bs-slide-to="1" aria-label="Slide 2"></button>
                </div>
                <div class="carousel-inner p-5" style={{ border: "1px solid grey" }}>
                  <div class="carousel-item active pe-5 ps-5" data-bs-interval="2000">
                    <div class="pb-4">
                      <h5>Age Range</h5>
                    </div>
                    <ResponsiveContainer width={"100%"} height={50 * data.length} debounce={50}>
                      <BarChart data={data} layout="vertical" margin={{ left: 10, right: maxTextWidth + (BAR_AXIS_SPACE - 8) }}>
                        <XAxis hide axisLine={false} type="number" />
                        <YAxis yAxisId={0} dataKey={xKey} type="category" axisLine={false} tickLine={false} />
                        <YAxis
                          orientation="right"
                          yAxisId={1}
                          dataKey={yKey}
                          type="category"
                          axisLine={false}
                          tickLine={false}
                          tickFormatter={(value) => value.toLocaleString()}
                          mirror
                          tick={{
                            transform: `translate(${maxTextWidth + BAR_AXIS_SPACE}, 0)`,
                          }}
                        />
                        <Bar dataKey={yKey} minPointSize={2} barSize={32}>
                          {data.map((d, idx) => {
                            return <Cell key={d[xKey]} fill={getColor(data.length, idx)} />;
                          })}
                        </Bar>
                      </BarChart>
                    </ResponsiveContainer>{" "}
                  </div>
                  <div class="carousel-item pe-5 ps-5">
                    <div class="pb-4">
                      <h5>Top Location</h5>
                    </div>
                    <ResponsiveContainer width={"100%"} height={50 * data.length} debounce={50}>
                      <BarChart data={data} layout="vertical" margin={{ left: 10, right: maxTextWidth + (BAR_AXIS_SPACE - 8) }}>
                        <XAxis hide axisLine={false} type="number" />
                        <YAxis yAxisId={0} dataKey={xKey} type="category" axisLine={false} tickLine={false} />
                        <YAxis
                          orientation="right"
                          yAxisId={1}
                          dataKey={yKey}
                          type="category"
                          axisLine={false}
                          tickLine={false}
                          tickFormatter={(value) => value.toLocaleString()}
                          mirror
                          tick={{
                            transform: `translate(${maxTextWidth + BAR_AXIS_SPACE}, 0)`,
                          }}
                        />
                        <Bar dataKey={yKey} minPointSize={2} barSize={32}>
                          {data.map((d, idx) => {
                            return <Cell key={d[xKey]} fill={getColor(data.length, idx)} />;
                          })}
                        </Bar>
                      </BarChart>
                    </ResponsiveContainer>{" "}
                  </div>
                </div>
                <button class="carousel-control-prev" type="button" data-bs-target="#carouselExampleDark" data-bs-slide="prev">
                  <span class="carousel-control-prev-icon" aria-hidden="true"></span>
                  <span class="visually-hidden">Previous</span>
                </button>
                <button class="carousel-control-next" type="button" data-bs-target="#carouselExampleDark" data-bs-slide="next">
                  <span class="carousel-control-next-icon" aria-hidden="true"></span>
                  <span class="visually-hidden">Next</span>
                </button>
              </div>
            </div>
            <div className="col-md-4 d-flex flex-column justify-content-center" style={{ border: "1px solid grey" }}>
              <div class="pt-2 text-center">
                <h5>Gender</h5>
              </div>
              <div className="text-center p-2">
                <PieChart width={350} height={350}>
                  <Pie data={dataGender} cx={160} cy={160} label={renderCustomizedLabel} labelLine={false} outerRadius={120} fill="#8884d8" dataKey="value" nameKey="name">
                    {data.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                    <Tooltip />
                  </Pie>
                  <Legend verticalAlign="bottom" align="center" iconType="square" iconSize={10} />
                </PieChart>
              </div>
            </div>
          </div>
        )}

        {!id && (
          <div className="row g-4 justify-content-between">
            <div className="col-sm-12 col-md-12">
              <table className="table">
                <thead>
                  <tr>
                    <th scope="col" style={{ width: "35%" }}></th>
                    <th scope="col" style={{ width: "13%" }} className="text-center">
                      View
                    </th>
                    <th scope="col" style={{ width: "13%" }} className="text-center">
                      Save
                    </th>
                    <th scope="col" style={{ width: "13%" }} className="text-center">
                      Likes
                    </th>
                    <th scope="col" style={{ width: "13%" }} className="text-center">
                      Comments
                    </th>
                    <th scope="col" style={{ width: "13%" }} className="text-center">
                      Engagement
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {articles
                    ? articles.articles?.map((article, index) => (
                        <tr key={index}>
                          <th className="text-start d-flex" scope="row">
                            <img src="https://source.unsplash.com/546x380" className="img-fluid rounded pe-3" alt={article.imageCaption} style={{ width: "100px", height: "80px" }} />
                            <div>
                              <a href={`/statistic?id=${article.id}`}>{article.title}</a>
                              <br /> <small className="fw-light">Published on Nov 18 . 5 min read </small>
                            </div>
                          </th>
                          <td className="text-center">{article.views}</td>
                          <td className="text-center">{article.views}</td>
                          <td className="text-center">{article.likes}</td>
                          <td className="text-center">{article.comments}</td>
                          <td className="text-center">{article.comments + articles.view + articles.like}</td>
                        </tr>
                      ))
                    : "No data"}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
