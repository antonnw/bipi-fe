/* eslint-disable jsx-a11y/anchor-is-valid */
import { Link } from "react-router-dom";

import {
  CardCategory,
  CardArticleDescBottom,
  CardArticleDescTop,
  CardArticleHorizontal,
  TopContributor,
} from "../components";
import "./style.css";

export function Home() {
  return (
    <div className="home">
      {/* banner start */}
      <section id="intro">
        <div className="jumbotron jumbotron-fluid">
          <div className="container">
            <h1 className="display-4">Find your next stay</h1>
            <p className="lead">
              Get the best princes on 2,000,000+ properties, worldwide
            </p>
          </div>
        </div>
      </section>
      {/* banner ends */}

      {/* container */}
      <div className="container d-flex flex-column" style={{ gap: "6rem" }}>
        {/* link panel */}
        <div className="row justify-content-center">
          <div className="col-lg-6 info-panel">
            <div className="row">
              <div className="col-lg  p-3 d-flex align-items-center gap-3 w-100 border-end">
                <p style={{ fontSize: "20px" }}>
                  <i className="fa-brands fa-google"></i>
                </p>
                <div className="w-100">
                  <span>Country</span>
                  <select className="border-none w-100">
                    <option value="Indonesia">Indonesia</option>
                    <option value="1">One</option>
                    <option value="2">Two</option>
                    <option value="3">Three</option>
                    <option value="4">Four</option>
                  </select>
                </div>
              </div>
              <div className="col-lg p-3 d-flex align-items-center gap-3 w-100">
                <p style={{ fontSize: "20px" }}>
                  <i className="fa-brands fa-google"></i>
                </p>
                <div className="w-100">
                  <span>City</span>
                  <select className="border-none w-100">
                    <option value="Denpasar">Denpasar</option>
                    <option value="1">One</option>
                    <option value="2">Two</option>
                    <option value="3">Three</option>
                  </select>
                </div>
              </div>
              <div className="col-lg p-3 w-100 d-flex align-items-center">
                <button
                  className="btn btn-dark w-100"
                  style={{
                    filter: `drop-shadow(0px 4px 4px rgba(0, 0, 0, 0.25))`,
                  }}
                >
                  Search
                </button>
              </div>
            </div>
          </div>
        </div>

        <div className="container mb-5">
          <div className="d-flex flex-wrap justify-content-center gap-4">
            {[1, 2, 3, 4, 5, 6, 7].map((item, index) => (
              <CardCategory key={index} name={item} />
            ))}
          </div>
        </div>

        <section id="article-card">
          <div className="section-header d-flex flex-sm-column flex-md-row justify-content-between align-items-center mb-3">
            <h2>Show All Articles</h2>
            <div className="d-flex align-items-center gap-3 overflow-auto">
              <button className="btn btn-outline-dark">Jepang</button>
              <button className="btn btn-outline-dark">Jepang</button>
              <button className="btn btn-outline-dark">Jepang</button>
            </div>
          </div>
          <hr />
          <div className="media-scroller">
            {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((item, index) => (
              <CardArticleDescBottom key={index} />
            ))}
          </div>
        </section>

        <section id="article-card">
          <div className="section-header mb-5">
            <h2>More To Explore</h2>
          </div>
          <div className="media-scroller">
            {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((item, index) => (
              <CardArticleDescTop key={index} />
            ))}
          </div>
        </section>

        <section id="popular-articles">
          <div className="section-header mb-5">
            <h2>Popular Articles from Bipi</h2>
          </div>
          <div className="row justify-content-center g-3">
            {/* big content */}
            <div className="col-sm-12 col-md-7">
              <div className="card border-none" style={{ boxShadow: "none" }}>
                <div
                  style={{
                    overflow: "hidden",
                    borderRadius: "5%",
                    position: "relative",
                  }}
                >
                  <img
                    src="https://source.unsplash.com/400x300?article"
                    className="card-img-top"
                    alt={"article"}
                  />
                  <div
                    className="rounded py-1 px-3"
                    style={{
                      backgroundColor: "orange",
                      color: "white",
                      padding: "2px",
                      position: "absolute",
                      top: "10px",
                      left: "10px",
                    }}
                  >
                    {"props.label"}
                  </div>
                </div>
                <div className="card-body">
                  <p className="card-text">
                    {`props.author`} -{" "}
                    <span className="fw-light">{"props.createdAt"}</span>
                  </p>
                  <h5 className="card-title">{"props.title"}</h5>
                  <p className="card-text">
                    Lorem ipsum dolor sit, amet consectetur adipisicing elit.
                    Necessitatibus autem, provident, a iusto nulla eius corporis
                    dolor iure, ad blanditiis aut repellendus! Inventore
                    eligendi quaerat rerum sint, quo suscipit voluptatibus.
                  </p>{" "}
                  <br />
                  <Link to="#" className="fw-bold text-black">
                    Read More
                  </Link>
                </div>
              </div>
            </div>
            {/* end big content */}
            <div className="col-sm-12 col-md-5 d-flex flex-column gap-2">
              {[1, 2, 3, 4, 5].map((item, index) => (
                <CardArticleHorizontal key={index} />
              ))}
            </div>
          </div>
        </section>

        <section id="top-contributors">
          <div className="section-header mb-5">
            <h2>Top Contributors</h2>
          </div>
          <div className="row justify-content-center g-3">
            {[1, 2, 3, 4, 5, 6].map((item, index) => (
              <div className="col-sm-6 col-md-4">
                <TopContributor key={index} />
              </div>
            ))}
          </div>
        </section>

        <section id="popular-articles">
          <div className="section-header mb-5">
            <h2>Popular Articles from Users</h2>
          </div>
          <div className="row justify-content-center g-3">
            {[1, 2, 3, 4, 5, 6].map((item, index) => (
              <div className="col-sm-12 col-md-6">
                <CardArticleHorizontal key={index} />
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
