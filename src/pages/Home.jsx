/* eslint-disable jsx-a11y/anchor-is-valid */
import { Link } from "react-router-dom";
import { useState, useEffect } from "react";
import { Metadata, CardArticleDescBottom, Button, CardArticleDescTop, CardArticleHorizontal, HighlightNews, TopContributor } from "../components";
import "./style.css";
import * as articlesData from "../data/articles";
import globe from "../assets/images/globe.svg";
import map from "../assets/images/map.svg";
import { render } from "@testing-library/react";
import blankImg from "../assets/images/5.svg";
import { Helmet } from "react-helmet";

export function Home() {
  const [articles, setArticles] = useState([]);

  const [contributors, setContributors] = useState([]);
  // nanti semua useEffect ganti model gini ya
  // Sorry salah aku awal2
  // udah?
  console.log(window.location.href)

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
      const queryParam = "?limit=300";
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

  // filter
  const [selectCountry, setSelectCountry] = useState();
  const [selectCity, setSelectCity] = useState();
  const [dataSearch, setDataSearch] = useState([]);
  const [articlesLength, setArticlesLength] = useState([]);
  const [mainArticlesLength, setMainArticlesLength] = useState([]);
  function addCategory(category) {
    setDataSearch([dataSearch[0], dataSearch[1], category]);
  }

  const [categoriesImage, setCategoriesImage] = useState([]);
  useEffect(() => {
    const getCategories = async () => {
      const queryParam = "?limit=7&country=" + dataSearch[0];
      const res = await articlesData.getCategories(queryParam);
      if (res.code !== 200) {
      }
      setCategoriesImage(() => res.data);
    };

    getCategories(dataSearch[0]);
  }, [dataSearch[0]]);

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

  return (
    <div className="home">
      <Metadata page={window.location.href}/>
      {/* banner start */}
      <section id="intro">
        <div className="jumbotron jumbotron-fluid">
          <div className="container">
            <h1 className="display-4">Kadin Siphron</h1>
            <h2 className="d-none">Bipi Articles</h2>
          </div>
        </div>
      </section>
      {/* banner ends */}
      <div className="container d-flex flex-column" style={{ gap: "2rem" }}>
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
                    className="border-none  w-100"
                    onChange={function (event) {
                      const index = event.target.selectedIndex;
                      setDataSearch([event.target[index].innerText]);
                      setSelectCountry(event.target.value);
                      setArticlesLength([]);
                    }}
                    style={{
                      border: "none",
                      boxShadow: "none",
                      outline: "none",
                      scrollBehavior: "smooth",
                    }}
                  >
                    <option className="list-option" value="">
                      All Country
                    </option>
                    {countries.length
                      ? countries
                          .filter((country) => country._count.articles > 0)
                          .map((countries, index) => (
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
                      setSelectCity(event.target.value);
                    }}
                    style={{
                      border: "none",
                      boxShadow: "none",
                      outline: "none",
                      scrollBehavior: "smooth",
                    }}
                  >
                    <option className="list-option">All City</option>
                    {cities.length
                      ? cities
                          .filter((cities) => cities.countryId === selectCountry && cities._count.articles > 0)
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

        <div className="container section-category">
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
                    className="category"
                    type="button"
                  >
                    <img src={categoriesImage[index]?.categoryCountryImages[0]?.image !== undefined ? categoriesImage[index]?.categoryCountryImages[0]?.image : blankImg} alt={category.name} width="133px" height="auto"/>
                    <h5 className="text-center">{category.name}</h5>
                  </div>
                ))
              : "LOADING"}
          </div>
        </div>

        <section id="article-card ">
          <div className="section-header d-flex flex-sm-column flex-md-row justify-content-between align-items-center ">
            <h3 className="section-title pe-3">Articles </h3>
            <div className=" scroll ">
              <div className="d-flex">
                {dataSearch.map((data) => (
                  <Button className="btn btn-outline-dark" key={data} text={data}></Button>
                ))}
              </div>
            </div>
          </div>
          <hr />
          {!dataSearch.length ? (
            <div className="media-scroller ">
              <div className="d-flex gap-3">
                {articles.length
                  ? articles
                      .filter((articles) => articles.isSubArticle === true)
                      .slice(0, 10)
                      .map((article, index) => <CardArticleDescBottom key={index} article={article} blankImg={blankImg} />)
                  : "LOADING"}
                  {articles.length
                  ? <span className="sub-article ms-2 me-2 show-all-btn">
                  <a href="/articles" className="text-decoration-none">
                    <div className="rounded-circle ms-2">
                      <i className="fa-md-xl fa-solid fa-arrow-right"></i>
                    </div>
                    <p className="fw-normal text-nowrap d-none d-md-block mt-2">Show All</p>
                  </a>
                </span>
                  : ""}
                
              </div>
            </div>
          ) : articlesLength.filter(filerSubArticle).length <= 10 ? (
            <div className="media-scroller">
              <div className="d-flex gap-3">
                {articles.length
                  ? articles
                      .filter(filerSubArticle)
                      .slice(0, 10)
                      .map((article, index) => <CardArticleDescBottom key={index} article={article} index={index} />)
                  : "LOADING"}
              </div>
            </div>
          ) : (
            <div>
              <div className="media-scroller">
                <div className="d-flex gap-3">
                  {articles.length
                    ? articles
                        .filter(filerSubArticle)
                        .slice(0, 10)
                        .map((article, index) => <CardArticleDescBottom key={index} article={article} index={index} />)
                    : "LOADING"}
                    {articles.length
                    ? <span className=" ms-4 show-all-btn">
                    <a href={`/articles?country=${selectCountry}&city=${selectCity}&category=${dataSearch[2]}`} className="text-decoration-none">
                      <div className="rounded-circle ms-2">
                        <i className="fa-md-xl fa-solid fa-arrow-right"></i>
                      </div>
                      <p className="fw-normal text-nowrap  mt-2">Show All</p>
                    </a>
                  </span>
                    : ""}
                  
                </div>
              </div>
            </div>
          )}
        </section>

        <section id="article-card">
          <div className="section-header">
            <h3 className="section-title pb-3">More To Explore</h3>
          </div>
          {!dataSearch.length ? (
            <div className="media-scroller">
              <div className="d-flex gap-3">
                {articles.length
                  ? articles
                      .filter((article) => article.isSubArticle === false && article.category.name !== "News")
                      .slice(0, 10)
                      .map((article, index) => <CardArticleDescTop key={index} article={article} />)
                  : "LOADING"}
                  {articles.length
                  ? <span className=" main-article  ms-2 me-2 show-all-btn">
                  <a href="/articles" className="text-decoration-none">
                    <div className="rounded-circle ms-3">
                      <i className="fa-md-xl fa-solid fa-arrow-right"></i>
                    </div>
                    <p className="fw-normal d-none d-md-block text-nowrap  mt-2">Show All</p>
                  </a>
                </span>
                  : ""}
                
              </div>
            </div>
          ) : articles.filter(filerMainArticle).length <= 10 ? (
            <div className="media-scroller">
              <div className="d-flex gap-3">
                {articles.length
                  ? articles
                      .filter(filerMainArticle)
                      .slice(0, 10)
                      .map((article, index) => <CardArticleDescTop key={index} article={article} />)
                  : "LOADING"}
              </div>
            </div>
          ) : (
            <div className="d-flex">
              <div className="media-scroller">
                <div className="d-flex gap-3">
                  {articles.length
                    ? articles
                        .filter(filerMainArticle)
                        .slice(0, 10)
                        .map((article, index) => <CardArticleDescTop key={index} article={article} />)
                    : "LOADING"}
                  <span className="main-article ms-4 show-all-btn">
                    <a href={`/articles?country=${selectCountry}&city=${selectCity}&category=${dataSearch[2]}`} className="text-decoration-none">
                      <div className="rounded-circle ms-2">
                        <i className="fa-md-xl fa-solid fa-arrow-right"></i>
                      </div>
                      <p className="fw-normal text-nowrap  mt-2">Show All</p>
                    </a>
                  </span>
                </div>
              </div>
            </div>
          )}
        </section>

        <section id="popular-articles">
          <div className="section-header mb-4">
            <h3 className="section-title">News</h3>
          </div>
          <div className="row justify-content-between">
            {/* big content */}
            <div className="col-sm-12 col-lg-6 col-md-6 d-flex flex-column gap-2">{news.length ? news.slice(0, 1).map((news, index) => <HighlightNews news={news} key={index} />) : "LOADING"}</div>

            {/* end big content */}
            <div className="col-sm-12 col-lg-6 col-md-6 d-flex flex-column">{news.length ? news.slice(1, 5).map((article, index) => <CardArticleHorizontal key={index} article={article} type="news-home" />) : "LOADING"}</div>
          </div>
        </section>

        <section id="top-contributors">
          <div className="section-header mb-4">
            <h3 className="section-title">Top Contributors</h3>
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
          <div className="section-header mb-4">
            <h3 className="section-title">Popular Articles from Bipi</h3>
          </div>
          <div className="row justify-content-between g-3">
            {articles.length
              ? articles.slice(0, 6).map((article, index) => (
                  <div key={index} className="col-sm-12 col-md-6">
                    <CardArticleHorizontal article={article} type="article" />
                  </div>
                ))
              : "LOADING"}
          </div>
        </section>

        <section id="popular-articles">
          <div className="section-header mb-4">
            <h3 className="section-title">Popular Articles from Users</h3>
          </div>
          <div className="row justify-content-between g-3">
            {articles.length
              ? articles.slice(0, 6).map((article, index) => (
                  <div className="col-sm-12 col-md-6" key={index}>
                    <CardArticleHorizontal article={article} type="article" />
                  </div>
                ))
              : "LOADING"}
          </div>
        </section>
      </div>
    </div>
  );
}
