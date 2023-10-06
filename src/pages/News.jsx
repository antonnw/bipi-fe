/* eslint-disable jsx-a11y/anchor-is-valid */
import { Link } from "react-router-dom";
import { useState, useEffect } from "react";
import * as articlesData from "../data/articles";

import {
  HighlightNews,
  RecommendedArticles,
  RecommendedBuddies,
  RecommendedTopics,
  RecentlySaved,
  CardArticleHorizontal,
  SearchBar,
  Metadata
} from "../components";

import "./style.css";

export function News() {
  const [news, setNews] = useState([]);
  useEffect(() => {
    const getNews = async () => {
      const queryParam = "?limit=100&&category=news";
      const res = await articlesData.getArticles(queryParam);

      if (res.code !== 200) {
      }
      setNews(() => res.data);
    };

    getNews();
  }, []);

  return (
    <div className="news mt-3">
      <Metadata page={window.location.href}/>
      <div className="container">
        <div className="row mt-5 pt-5 justify-content-between">
          <div className="col-sm-12 col-md-8 col-lg-7">
            <h1 className=" pb-3">News</h1>
            <SearchBar placeholder="search" page="news" />

            <section id="popular-articles">
              <div className="section-header mb-5 me-0 pe-0"></div>
              {/* big content */}
              {news.length ? news.slice(0, 1).map((news, index) => <HighlightNews news={news} key={index} />) : (<div className="my-3">No Data...</div>)}
            </section>
            <h2 className="mb-4">Headlines</h2>
            <div className="flex flex-column gap-4">{news.length ? news.slice(1, 6).map((article, index) => <CardArticleHorizontal key={index} article={article} type="news" />) : (<div>No Data...</div>)}</div>
            <hr />
            <div className={`${news.length ? 'd-flex' : 'd-none'} justify-content-center pt-5 pb-5`}>
              <Link onClick={() => (window.location.href = `/news-list`)}>
                <button className="btn btn-outline-dark py-1 px-3">Show More</button>
              </Link>
            </div>
          </div>
          <div className="col-md-3 mt-0">
            <RecommendedTopics />
            <RecommendedArticles />
            <RecentlySaved />
            <RecommendedBuddies context="Recommended Buddies" />
          </div>
        </div>
      </div>
    </div>
  );
}
