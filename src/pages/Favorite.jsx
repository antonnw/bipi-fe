import { useState, useEffect } from "react";
import { CardArticleHorizontal, FilterArticle } from "../components";
import "./style.css";
import axios from "axios";
import ReactPaginate from "react-paginate";

import * as articlesData from "../data/articles";

import { RecommendedArticles, RecommendedTopics, RecommendedBuddies } from "../components";
import "./style.css";

export function Favorite() {
  const token = JSON.parse(localStorage.getItem("tokens")).data.access_token;

  const [articlesFavorite, setArticlesFavorite] = useState([]);
  useEffect(() => {
    async function fetchData() {
      axios.defaults.headers.common["Authorization"] = `Bearer ${token}`;

      const response = await axios.get("http://localhost:3000/liked/articles?limit=100").then((response) => setArticlesFavorite(response.data));
      return response;
    }
    fetchData();
  }, []);

  const [articlesSaved, setArticlesSaved] = useState([]);
  useEffect(() => {
    async function fetchData() {
      axios.defaults.headers.common["Authorization"] = `Bearer ${token}`;

      const response = await axios.get("http://localhost:3000/bookmarked/articles?limit=100").then((response) => setArticlesSaved(response.data));
      return response;
    }
    fetchData();
  }, []);

  const favorite = articlesFavorite.data?.length;
  const saved = articlesSaved.data?.length;
  const [activeCategory, setActiveCategory] = useState();

  if (activeCategory === undefined) {
    setTimeout(() => {
      setActiveCategory("Likes (" + favorite + ")");
    }, 1000);
  }

  const [pageNumber, setPageNumber] = useState(0);
  const usersPerPage = 10;
  const pageVisited = pageNumber * usersPerPage;
  let pageCount;
  if (activeCategory === "Likes (" + favorite + ")") {
    pageCount = Math.ceil(articlesFavorite.data?.length / usersPerPage);
  }
  if (activeCategory === "Recently Saved (" + saved + ")") {
    pageCount = Math.ceil(articlesSaved.data?.length / usersPerPage);
  }
  const changePage = ({ selected }) => {
    setPageNumber(selected);
  };

  return (
    <div className="articles d-flex flex-column" style={{ marginTop: "6.5rem", gap: "4.5rem" }}>
      <div className="container d-flex flex-column gap-5">
        {activeCategory === "Likes (" + favorite + ")" && <h1>Favorite Articles</h1>}
        {activeCategory === "Recently Saved (" + saved + ")" && <h1>Saved Articles</h1>}
        <h2 className="d-none">Article Favorite</h2>
        <div className="d-flex flex-wrap justify-content-between align-items-center gap-2 " style={{ borderBottom: "1px grey solid" }}>
          <div className="d-flex flex-wrap gap-4">
            {["Likes (" + favorite + ")", "Recently Saved (" + saved + ")"].map((item, index) => (
              <div key={item} className={`p-2 ${activeCategory === item && "border-bottom-blue"}`}>
                <a href="#" onClick={() => setActiveCategory(item)} className={`text-black text-decoration-none ${activeCategory === item && "text-blue"}`} style={{ fontSize: "18px", color: "black" }}>
                  {item}
                </a>
              </div>
            ))}
          </div>
        </div>
        <div className="row g-4 justify-content-center">
          <div className="col-sm-12 col-md-8">
            <div className="flex flex-column gap-4">
              {activeCategory === "Likes (" + favorite + ")" && articlesFavorite.data?.length
                ? articlesFavorite.data?.slice(pageVisited, pageVisited + usersPerPage).map((article, index) => <CardArticleHorizontal key={article.id} article={article} type="article-list" />)
                : ""}
              {activeCategory === "Recently Saved (" + saved + ")" && articlesSaved.data?.length
                ? articlesSaved.data?.slice(pageVisited, pageVisited + usersPerPage).map((article, index) => <CardArticleHorizontal key={article.id} article={article} type="article-list"/>)
                : ""}
            </div>
            <ReactPaginate
              breakLabel="..."
              nextLabel={">"}
              onPageChange={changePage}
              pageRangeDisplayed={3}
              pageCount={pageCount}
              previousLabel={"<"}
              renderOnZeroPageCount={null}
              containerClassName={"paginationBttns"}
              pageLinkClassName="pagee-num"
              previousLinkClassName={"previousBttn"}
              nextLinkClassName={"nextBttn"}
              disabledClassName={"paginationDisabled"}
              activeClassName={"paginationActive"}
            />
          </div>
          <div className="col-md-4 row mt-0 g-5">
            <RecommendedTopics />
            <RecommendedArticles />
            <RecommendedBuddies context="Recommended Buddies" />
          </div>
        </div>
      </div>
    </div>
  );
}
