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
          <div className="col-lg-7">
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
            <h2>Headlines</h2>
          </div>
          <div className="col-lg-3 "></div>
        </div>
      </div>
    </div>
  );
}
