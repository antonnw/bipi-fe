/* eslint-disable jsx-a11y/anchor-is-valid */
import { Link } from "react-router-dom";
import { useState, useEffect } from "react";

import {
  CardCategory,
  CardArticleDescBottom,
  CardArticleDescTop,
  CardArticleHorizontal,
  TopContributor,
  FilterArticle,
} from "../components";
import{
  Button
} from "../components/Button"

import "./style.css";
import * as articlesData from '../data/articles'

export function Home() {
  const [articles, setArticles] = useState([]);
  useEffect(async () => {
    const queryParam = "limit=6";
    const res = await articlesData.getArticles(queryParam);

    if (res.code !== 200) {
      
    }
    setArticles(() => res.data);

    console.log({res})
  }, [])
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
          <FilterArticle />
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
          {
            articles.length ?
              articles.map((article, index) => (
            <CardArticleDescBottom key={index} article={article} />
            ))
            : 'LOADING'
          }
            
          </div>
        </section>

        <section id="article-card">
          <div className="section-header mb-5">
            <h2>More To Explore</h2>
          </div>
          <div className="media-scroller">
          {
            articles.length ?
              articles.map((article, index) => (
            <CardArticleDescTop key={index} article={article} />
            ))
            : 'LOADING'
          }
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
            {
                articles.length ?
                  articles.map((article, index) => (
                  <CardArticleHorizontal key={index} article={article} />
                ))
                : 'LOADING'
              }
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
          {
            articles.length ?
              articles.map((article, index) => (
                <div className="col-sm-12 col-md-6">
            <CardArticleHorizontal key={index} article={article} />
            </div>
            ))
            : 'LOADING'
          }

          </div>
        </section>
      </div>
      
    </div>
  );
}
