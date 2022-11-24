/* eslint-disable jsx-a11y/anchor-is-valid */
import { Link } from "react-router-dom";

import { CardCategory, CardArticleDescBottom, CardArticleDescTop, CardArticleHorizontal, TopContributor, SearchBar } from "../components";
import { Button } from "../components/Button";

import "./style.css";

export function News() {
  return (
    <div className="news">
      <div className="container">
        <div className="row justify-content-between">
          <div className="col-sm-12 col-md-8">
            <h1 className="mt-5 pt-3 pb-3">News</h1>
            <SearchBar placeholder="search" />

            <section id="popular-articles">
              <div className="section-header mb-5"></div>
              {/* big content */}
              <div className="card border-none" style={{ boxShadow: "none" }}>
                <div
                  style={{
                    overflow: "hidden",
                    borderRadius: "3%",
                  }}
                >
                  <img src="https://source.unsplash.com/400x300?article" className="card-img-top" alt={"article"} />
                  <div
                    style={{
                      backgroundColor: "orange",
                      color: "white",
                      position: "absolute",
                      top: "10px",
                    }}
                  ></div>
                </div>
                <div className="card-body pe-0">
                  <p className="card-text">
                    {`props.author`} - <span className="fw-light">{"props.createdAt"}</span>
                  </p>
                  <h5 className="card-title">{"props.title"}</h5>
                  <p className="card-text">
                    Lorem ipsum dolor sit, amet consectetur adipisicing elit. Necessitatibus autem, provident, a iusto nulla eius corporis dolor iure, ad blanditiis aut repellendus! Inventore eligendi quaerat rerum sint, quo suscipit
                    voluptatibus.
                  </p>{" "}
                  <br />
                  <Link to="#" className="fw-bold text-black">
                    Read More
                  </Link>
                </div>
              </div>
            </section>
            <h2 className="mb-4">Headlines</h2>
                <div className="flex flex-column gap-4">
                {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((item, index) => (
                    <CardArticleHorizontal key={index} />
                ))}
                </div>
                <hr />
                <div className="d-flex justify-content-center pt-5">
                <button className="btn btn-outline-dark py-1 px-3">
                  Show More
                </button>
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
