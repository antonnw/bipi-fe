/* eslint-disable jsx-a11y/anchor-is-valid */
import { useState, useEffect } from "react";
import { CardArticleHorizontal, FilterArticle } from "../components";
import "./style.css";

import * as articlesData from '../data/articles'

export function Articles() {
  const [activeCategory, setActiveCategory] = useState("Show All");
  const [articles, setArticles] = useState([]);

  useEffect(async () => {
    const queryParam = "limit=10";
    const res = await articlesData.getArticles(queryParam);

    if (res.code !== 200) {
      
    }
    setArticles(() => res.data);

    console.log({res})
  }, [])

  return (
    <div
      className="articles d-flex flex-column"
      style={{ marginTop: "6.5rem", gap: "4.5rem" }}
    >
      <div className="row justify-content-center mt-3">
        <FilterArticle />
      </div>

      <div className="container d-flex flex-column gap-5">
        <div
          className="d-flex flex-wrap justify-content-between align-items-center gap-2 "
          style={{ borderBottom: "1px grey solid" }}
        >
          <div className="d-flex flex-wrap gap-4">
            {[
              "Show All",
              "Culture",
              "Culinary",
              "Landscape",
              "Beach",
              "Shopping",
              "Park",
            ].map((item, index) => (
              <div
                className={`p-2 ${
                  activeCategory === item && "border-bottom-blue"
                }`}
              >
                <a
                  href="#"
                  onClick={() => setActiveCategory(item)}
                  className={`text-black text-decoration-none ${
                    activeCategory === item && "text-blue"
                  }`}
                  style={{ fontSize: "18px", color: "black" }}
                >
                  {item}
                </a>
              </div>
            ))}
          </div>
          <div>
            <div className="dropdown">
              <select
                name="tags"
                className="border-none"
                style={{ width: "180px", fontSize: "18px" }}
              >
                <option value="Culinary">Culinary</option>
                <option value="Landscape">Landscape</option>
                <option value="Shopping">Shopping</option>
              </select>
            </div>
          </div>
        </div>
        <div className="row g-4 justify-content-center">
          <div className="col-sm-12 col-md-8">
            <div className="flex flex-column gap-4">
              {
                articles.length ?
                  articles.map((article, index) => (
                  <CardArticleHorizontal key={index} article={article} />
                ))
                : 'LOADING'
              }
            </div>
          </div>
          <div className="d-sm-none d-md-block col-md-4 row g-5">
            <div className="col-12">
              <h4>Recommended Topics</h4>
              <div className="d-flex flex-wrap gap-3">
                <button className="btn btn-outline-dark py-1 px-3">
                  Jepang
                </button>
                <button className="btn btn-outline-dark py-1 px-3">
                  New York
                </button>
                <button className="btn btn-outline-dark py-1 px-3">
                  Landscape
                </button>
                <button className="btn btn-outline-dark py-1 px-3">
                  Shopping
                </button>
                <button className="btn btn-outline-dark py-1 px-3">
                  Culture
                </button>
                <button className="btn btn-outline-dark py-1 px-3">
                  Shopping
                </button>
              </div>
            </div>
            <div className="col-12">
              <h4>Recommended Article</h4>
              <div className="d-flex flex-column gap-3">
                {[1, 2].map((item, index) => (
                  <div key={index}>
                    <p
                      style={{
                        fontWeight: "400",
                        fontSize: "16px",
                        lineHeight: "24px",
                        color: "#393939",
                        marginBottom: "0",
                      }}
                    >
                      Craig Bator
                    </p>
                    <p
                      style={{
                        fontWeight: "700",
                        fontSize: "16px",
                        lineHeight: "21px",
                        color: "#393939",
                        marginBottom: "2px",
                      }}
                    >
                      Taste the World in One City: Cleveland
                    </p>
                    <p
                      style={{
                        fontWeight: "400",
                        fontSize: "12px",
                        lineHeight: "24px",
                        color: "rgba(57, 57, 57, 0.6)",
                      }}
                    >
                      4 min read
                    </p>
                  </div>
                ))}
                <a
                  href="#"
                  style={{
                    fontWeight: "500",
                    fontSize: "16px",
                    lineHeight: "21px",
                  }}
                >
                  See All
                </a>
              </div>
            </div>
            <div className="col-12">
              <h4>Recently Saved</h4>
              <div className="d-flex flex-column gap-3">
                {[1, 2].map((item, index) => (
                  <div key={index}>
                    <p
                      style={{
                        fontWeight: "400",
                        fontSize: "16px",
                        lineHeight: "24px",
                        color: "#393939",
                        marginBottom: "0",
                      }}
                    >
                      Craig Bator
                    </p>
                    <p
                      style={{
                        fontWeight: "700",
                        fontSize: "16px",
                        lineHeight: "21px",
                        color: "#393939",
                        marginBottom: "2px",
                      }}
                    >
                      Taste the World in One City: Cleveland
                    </p>
                    <p
                      style={{
                        fontWeight: "400",
                        fontSize: "12px",
                        lineHeight: "24px",
                        color: "rgba(57, 57, 57, 0.6)",
                      }}
                    >
                      4 min read
                    </p>
                  </div>
                ))}
                <a
                  href="#"
                  style={{
                    fontWeight: "500",
                    fontSize: "16px",
                    lineHeight: "21px",
                  }}
                >
                  See All
                </a>
              </div>
            </div>
            <div className="col-12">
              <h4>Recommended Buddies</h4>
              <div className="d-flex flex-column gap-3">
                {[1, 2, 3, 4].map((item, index) => (
                  <div className="d-flex align-items-center gap-3">
                    <img
                      src="https://source.unsplash.com/300x300?person"
                      style={{ width: "75px" }}
                      className="rounded-circle"
                      alt={"item.name"}
                    />
                    <div>
                      <p>
                        <span className="fw-bolder">{"James"}</span>
                        <br />
                        {"Thank you! That was very helpful!"}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
