/* eslint-disable jsx-a11y/anchor-is-valid */
import { useState } from "react";
import { CardArticleBig, FilterArticle, SearchBar } from "../components";
import "./style.css";

export function UserArticles() {
  const [activeCategory, setActiveCategory] = useState("Show All");

  return (
    <div
      className="articles d-flex flex-column"
      style={{ marginTop: "6.5rem", gap: "4.5rem" }}
    >


      <div className="container d-flex flex-column gap-5">
      <h1>Emertson George</h1>
        
        <div className="row g-4 justify-content-between">
          <div className="col-sm-12 col-md-7">
            <div className="flex flex-column gap-4">
              {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((item, index) => (
                <CardArticleBig key={index} />
              ))}
            </div>
          </div>
          <div className="d-sm-none d-md-block col-md-4 row">
          <img src="https://source.unsplash.com/400x400?people" style={{ width: "150px", borderRadius: "50%" }} />
            <h4 className="pt-3">Emerson George</h4>
            <p>Bipi Staff Writter <br /><small>lorem duuddu duduej ejijuu</small></p>
            <h6>586 Post</h6>
            <SearchBar placeholder="Search Posts"/>
            <div className="col-12 mt-5">
              <h4>Blogs like this one</h4>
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
