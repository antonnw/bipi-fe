/* eslint-disable jsx-a11y/anchor-is-valid */
import { Link } from "react-router-dom";
import { useState, useEffect } from "react";
import { CardArticleDescBottom, CardArticleDescTop, CardArticleHorizontal, HighlightNews, TopContributor } from "../components";
import "./style.css";
import * as articlesData from "../data/articles";
import globe from "../assets/images/globe.svg";
import map from "../assets/images/map.svg";
import { render } from "@testing-library/react";
import blankImg from "../assets/images/5.jpg";
import styled from "styled-components";

export function Home() {
  const [articles, setArticles] = useState([]);

  const [contributors, setContributors] = useState([]);
  // nanti semua useEffect ganti model gini ya
  // Sorry salah aku awal2
  // udah?

  useEffect(() => {
    const getContributors = async () => {
      const queryParam = "";
      const res = await articlesData.getContributors(queryParam);

      if (res.code !== 200) {
      }
      setContributors(() => res.data);
    };

    getContributors();
  }, []);
  const [countries, setCountries] = useState([]);
  useEffect(() => {
    const getCountries = async () => {
      const queryParam = "?limit=10";
      const res = await articlesData.getCountries(queryParam);

      if (res.code !== 200) {
      }
      setCountries(() => res.data);
    };

    getCountries();
  }, []);
  const [cities, setCities] = useState([]);
  useEffect(() => {
    const getCities = async () => {
      const queryParam = "?country=" + "&limit=120";
      const res = await articlesData.getCities(queryParam);

      if (res.code !== 200) {
      }
      setCities(() => res.data);
    };

    getCities();
  }, []);

  // console.log(selectCountry);
  // const country = "&country=country-o2zkZghoCO0Ds6oUfucx";
  // console.log(dataSearch);
  useEffect(() => {
    const getArticles = async () => {
      const queryParam = "?limit=50";

      const res = await articlesData.getArticles(queryParam);

      if (res.code !== 200) {
      }
      setArticles(() => res.data);
    };

    getArticles();
  }, []);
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
  const [categories, setCategories] = useState([]);
  useEffect(() => {
    const getCategories = async () => {
      const queryParam = "?limit=7";
      const res = await articlesData.getCategories(queryParam);

      if (res.code !== 200) {
      }
      setCategories(() => res.data);
    };

    getCategories();
  }, []);

  const [categoriesImage, setCategoriesImage] = useState([]);
  useEffect(() => {
    const getCategories = async () => {
      const queryParam = "?limit=7";
      const res = await articlesData.getCategories(queryParam);

      if (res.code !== 200) {
      }
      setCategoriesImage(() => res.data[5].categoryCountryImages[0].image);
    };

    getCategories();
  }, []);
  // console.log(categoriesImage)

  // filter
  const [selectCountry, setSelectCountry] = useState();
  const [dataSearch, setDataSearch] = useState([]);
  const [articlesLength, setArticlesLength] = useState([]);
  const [mainArticlesLength, setMainArticlesLength] = useState([]);
  function addCategory(category) {
    setDataSearch([dataSearch[0], dataSearch[1], category]);
  }

  let filerSubArticle;
  let filerMainArticle;
  if (dataSearch[0] !== undefined && dataSearch[1] !== undefined && dataSearch[2] !== undefined) {
    filerSubArticle = (articles) => articles.isSubArticle === true && articles.country.name === dataSearch[0] && articles.city.name === dataSearch[1] && articles.category.name === dataSearch[2];
    filerMainArticle = (articles) => articles.isSubArticle === false && articles.country.name === dataSearch[0] && articles.city.name === dataSearch[1] && articles.category.name === dataSearch[2];
  }
  if (dataSearch[0] !== undefined && dataSearch[1] !== undefined && dataSearch[2] === undefined) {
    filerSubArticle = (articles) => articles.isSubArticle === true && articles.country.name === dataSearch[0] && articles.city.name === dataSearch[1];
    filerMainArticle = (articles) => articles.isSubArticle === false && articles.country.name === dataSearch[0] && articles.city.name === dataSearch[1];
  }
  if (dataSearch[0] !== undefined && dataSearch[1] === undefined && dataSearch[2] === undefined) {
    filerSubArticle = (articles) => articles.isSubArticle === true && articles.country.name === dataSearch[0];
    filerMainArticle = (articles) => articles.isSubArticle === false && articles.country.name === dataSearch[0];
  }
  if (dataSearch[0] === undefined && dataSearch[2] !== undefined) {
    filerSubArticle = (articles) => articles.isSubArticle === true && articles.category.name === dataSearch[2];
    filerMainArticle = (articles) => articles.isSubArticle === false && articles.category.name === dataSearch[2];
  }
  if (dataSearch[0] !== undefined && dataSearch[1] === undefined && dataSearch[2] !== undefined) {
    filerSubArticle = (articles) => articles.isSubArticle === true && articles.country.name === dataSearch[0] && articles.category.name === dataSearch[2];
    filerMainArticle = (articles) => articles.isSubArticle === false && articles.country.name === dataSearch[0] && articles.category.name === dataSearch[2];
  }

  if (articles.length !== 0 && filerSubArticle !== undefined) {
    articles.filter(filerSubArticle).map((article, index) => articlesLength.push(article));
  }
  if (articles.length !== 0 && filerMainArticle !== undefined) {
    articles.filter(filerMainArticle).map((article, index) => mainArticlesLength.push(article));
  }

  console.log(news);
  return (
    <div className="home">
      {/* banner start */}
      <section id="intro">
        <div className="jumbotron jumbotron-fluid">
          <div className="container">
            <h1 className="display-4">Kadin Siphron</h1>
          </div>
        </div>
      </section>
      {/* banner ends */}
      <div className="container d-flex flex-column" style={{ gap: "6rem" }}>
        {/* link panel */}
        <div className="row justify-content-center">
          <div className="col-lg-6 col-11 info-panel">
            {/* <form onSubmit={addSearch} className="row d-flex flexx-row"> */}
            <div className="row option">
              <div className="col p-3 d-flex align-items-center gap-3 w-100 border-end">
                <img src={globe} alt="globe" />
                <div className="w-100">
                  <span>Country</span>
                  <select
                    className="border-none w-100"
                    onChange={function (event) {
                      const index = event.target.selectedIndex;
                      setDataSearch([event.target[index].innerText]);
                      setSelectCountry(event.target.value);
                      setArticlesLength([]);
                    }}
                  >
                    <option className="list-option" value="">
                      All Country
                    </option>
                    {countries.length
                      ? countries.map((countries, index) => (
                          <option className="list-option" key={countries.id} value={countries.id}>
                            {countries.name}
                          </option>
                        ))
                      : "LOADING"}
                  </select>
                </div>
              </div>
              <div className="col p-3 d-flex align-items-center gap-3 w-100">
                <img src={map} alt="map" />
                <div className="w-100">
                  <span>City</span>
                  <select
                    className="border-none w-100"
                    onChange={function (event) {
                      const index = event.target.selectedIndex;
                      const sCity = event.target[index].innerText;
                      setDataSearch([dataSearch[0], sCity]);
                      console.log([dataSearch]);
                    }}
                  >
                    <option className="list-option">All City</option>
                    {cities.length
                      ? cities
                          .filter((cities) => cities.countryId === selectCountry)
                          .map((cities, index) => (
                            <option className="list-option" key={cities.id} value={cities.id}>
                              {cities.name}
                            </option>
                          ))
                      : "LOADING"}
                  </select>
                </div>
              </div>
            </div>

            {/* <div className="col-md p-3 w-100 d-flex align-items-center">
                <button
                  className="btn btn-dark w-100"
                  style={{
                    filter: `drop-shadow(0px 4px 4px rgba(0, 0, 0, 0.25))`,
                  }}
                  type="submit"
                >
                  Search
                </button>
              </div> */}
            {/* </form> */}
          </div>
        </div>

        <div className="container">
          <div className="scroll d-flex justify-content-between">
            {/* {[1, 2, 3, 4, 5, 6, 7].map((item, index) => (
              <CardCategory key={index} name={item} />
            ))} */}
            {categories.length
              ? categories.map((category, index) => (
                  <div
                    key={index}
                    href="#"
                    onClick={() => {
                      addCategory(category.name);
                    }}
                    className="category d-flex "
                    type="button"
                  >
                    <div className="position-relative">
                      <img src={blankImg} alt={category.name} />
                      <h5 className="text-center">{category.name}</h5>
                    </div>
                  </div>
                ))
              : "LOADING"}
          </div>
        </div>

        <section id="article-card">
          <div className="section-header d-flex flex-sm-column flex-md-row justify-content-between align-items-center ">
            <h2 className="section-title">Articles </h2>
            <div className="d-flex align-items-center gap-3 overflow-auto">
              {dataSearch.map(function (search) {
                return (
                  <button className="btn btn-outline-dark" key={search}>
                    {search}
                  </button>
                );
              })}
            </div>
          </div>
          <hr />
          {!dataSearch.length ? (
            <div className="media-scroller">
              {articles.length
                ? articles
                    .filter((articles) => articles.isSubArticle === true)
                    .slice(0, 10)
                    .map((article, index) => <CardArticleDescBottom key={index} article={article} blankImg={blankImg} />)
                : "LOADING"}
              <span className="align-self-center ms-4 show-all-btn">
                <div className="rounded-circle ms-2">
                  <i className="fa-xl fa-solid fa-arrow-right"></i>
                </div>
                <p className="fw-normal mt-2">Show All</p>{" "}
              </span>
            </div>
          ) : articlesLength.length <= 10 ? (
            <div className="media-scroller">{articles.length ? articles.filter(filerSubArticle).map((article, index) => <CardArticleDescBottom key={index} article={article} index={index} />) : "LOADING"}</div>
          ) : (
            <div className="d-flex">
              <span>
                <i className="fa-solid fa-arrow-right"></i>
              </span>
              <div className="media-scroller">{articles.length ? articles.filter(filerSubArticle).map((article, index) => <CardArticleDescBottom key={index} article={article} index={index} />) : "LOADING"}</div>
            </div>
          )}
        </section>

        <section id="article-card">
          <div className="section-header">
            <h2 className="section-title pb-3">More To Explore</h2>
          </div>
          {!dataSearch.length ? (
            <div className="media-scroller">
              {articles.length
                ? articles
                    .filter((articles) => articles.isSubArticle === false)
                    .slice(0, 10)
                    .map((article, index) => <CardArticleDescTop key={index} article={article} />)
                : "LOADING"}
            </div>
          ) : mainArticlesLength.length <= 10 ? (
            <div className="media-scroller">{articles.length ? articles.filter(filerMainArticle).map((article, index) => <CardArticleDescTop key={index} article={article} />) : "LOADING"}</div>
          ) : (
            <div className="d-flex">
              <span>
                <i className="fa-solid fa-arrow-right"></i>
              </span>
              <div className="media-scroller">{articles.length ? articles.filter(filerMainArticle).map((article, index) => <CardArticleDescTop key={index} article={article} />) : "LOADING"}</div>
            </div>
          )}
        </section>

        <section id="popular-articles">
          <div className="section-header mb-5">
            <h2 className="section-title">News</h2>
          </div>
          <div className="row justify-content-between">
            {/* big content */}
            <div className="col-sm-12 col-lg-7 col-md-6 d-flex flex-column gap-2">{news.length ? news.slice(0, 1).map((news, index) => <HighlightNews news={news} key={index} />) : "LOADING"}</div>

            {/* end big content */}
            <div className="col-sm-12 col-lg-5 col-md-6 d-flex flex-column gap-2">{news.length ? news.slice(1, 6).map((article, index) => <CardArticleHorizontal key={index} article={article} type="news-home" />) : "LOADING"}</div>
          </div>
        </section>

        <section id="top-contributors">
          <div className="section-header mb-5">
            <h2 className="section-title">Top Contributors</h2>
          </div>
          <div className="row justify-content-center g-3">
            {contributors.length
              ? contributors.map((contributor, index) => (
                  <div key={index} className="col-sm-6 col-md-4">
                    <TopContributor rank={index + 1} contributor={contributor} />
                  </div>
                ))
              : "LOADING"}
          </div>
        </section>

        <section id="popular-articles">
          <div className="section-header mb-5">
            <h2 className="section-title">Popular Articles from Bipi</h2>
          </div>
          <div className="row justify-content-center g-3">
            {articles.length
              ? articles.slice(0, 6).map((article, index) => (
                  <div key={index} className="col-sm-12 col-md-6">
                    <CardArticleHorizontal article={article} />
                  </div>
                ))
              : "LOADING"}
          </div>
        </section>

        <section id="popular-articles">
          <div className="section-header mb-5">
            <h2 className="section-title">Popular Articles from Users</h2>
          </div>
          <div className="row justify-content-center g-3">
            {articles.length
              ? articles.slice(0, 6).map((article, index) => (
                  <div className="col-sm-12 col-md-6" key={index}>
                    <CardArticleHorizontal article={article} />
                  </div>
                ))
              : "LOADING"}
          </div>
        </section>
      </div>
    </div>
  );
}
