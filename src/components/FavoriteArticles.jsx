import axios from "axios";
import { useState, useEffect } from "react";
import * as articlesData from "../data/articles";
import jwtInterceptor from "./shared/jwtInterceptor";
export function FavoriteArticles(props) {
  const [articles, setArticles] = useState([]);

  const token = JSON.parse(localStorage.getItem("tokens")).data.access_token;
  // useEffect(async () => {
  //   axios.defaults.headers.common["Authorization"] = `Bearer ${token}`;
  //   await axios.get("http://localhost:3000/liked/articles?limit=100")
  //   .then((response) => setArticles(response.data));

  // }, [token]);
  useEffect(() => {
    async function fetchData() {
      axios.defaults.headers.common["Authorization"] = `Bearer ${token}`;
      // You can await here
      const response = await axios.get("http://localhost:3000/liked/articles?limit=5").then((response) => setArticles(response.data));
      return response;
    }
    fetchData();
  }, [token]);

  return (
    <div className="col-12">
      <h4>Favorite Articles</h4>
      <div className="d-flex flex-column gap-3">
        {articles.data?.length
          ? articles.data?.map((article, index) => (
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
                  {article.user?.traveler?.name}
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
                  {article.readingTime?.text}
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
