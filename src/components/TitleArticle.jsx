import { useState, useEffect } from "react";
import * as articlesData from "../data/articles";
import { Link } from "react-router-dom";

export function TitleArticle(props) {
  const { subArticle } = props;

  return (
    <div className="col-12 mt-3">
      <h4>
        {" "}
        <Link to={`/articles/${subArticle.id}`}>{subArticle.title} </Link>
      </h4>
      <div className="d-flex flex-column">
        <div>
          <p
            style={{
              fontWeight: "700",
              fontSize: "16px",
              lineHeight: "21px",
              color: "#393939",
              marginBottom: "2px",
            }}
          >
            {subArticle.readingTime.text}
          </p>
        </div>
      </div>
    </div>
  );
}
