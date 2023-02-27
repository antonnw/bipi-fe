import { useState, useEffect } from "react";
import * as articlesData from "../data/articles";

export function RecommendedArticles(props) {
  const [articles, setArticles] = useState([]);

  useEffect(async () => {
    const queryParam = "?limit=5";
    const res = await articlesData.getArticles(queryParam);

    if (res.code !== 200) {
    }
    setArticles(() => res.data);

    // console.log({ res });
  }, []);

  return (
    <div className="col-12 pt-5">
      <h4>Recommended Article</h4>
      <div className="d-flex flex-column gap-3">
        {articles.length
          ? articles.map((article, index) => (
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
                  {article.user.traveler?.name}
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
                  {article.title}
                  {/* {article.content.substring(0,100)} */}
                </p>
                <p
                  style={{
                    fontWeight: "400",
                    fontSize: "12px",
                    lineHeight: "24px",
                    color: "rgba(57, 57, 57, 0.6)",
                  }}
                >
                  {article.readingTime.text}
                </p>
              </div>
            ))
          : "LOADING"}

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
  );
}
