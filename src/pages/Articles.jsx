/* eslint-disable jsx-a11y/anchor-is-valid */
import { useState, useEffect, useContext } from "react";
import { CardArticleHorizontal, FilterArticle, RecommendedTopics, RecommendedArticles, RecommendedBuddies, RecentlySaved, PreferredArticle, FavoriteArticles } from "../components";
import "./style.css";
import ReactPaginate from "react-paginate";
import globe from "../assets/images/globe.svg";
import map from "../assets/images/map.svg";
import * as articlesData from "../data/articles";
import { useNavigate } from "react-router-dom";
import AuthContext from "./../components/shared/AuthContext";

export function Articles() {
  const { user } = useContext(AuthContext);
  const [activeCategory, setActiveCategory] = useState("Show All");
  const [articles, setArticles] = useState([]);
  const navigate = useNavigate();
  const queryParameters = new URLSearchParams(window.location.search);
  const orderBy = queryParameters.get("orderBy");
  //   const queryParams = new URLSearchParams("?term=pizza&location=Bangalore")
  // const term = queryParams.get("term")
  // console.log(window.location)
  // console.log(term)

  useEffect(async () => {
    let queryParam;
    if (orderBy === "Newest" || orderBy === null) {
      queryParam = "?limit=50";
    }
    if (orderBy === "Best") {
      queryParam = "?orderBy=likes&order=desc&limit=10";
    }
    if (orderBy === "Popular") {
      queryParam = "?orderBy=views&order=desc&limit=10";
    }
    // const  queryParam = "?limit=50";

    const res = await articlesData.getArticles(queryParam);

    if (res.code !== 200) {
    }
    setArticles((data) => res.data);

    // console.log({ res });
  }, []);

  const [countries, setCountries] = useState([]);
  useEffect(async () => {
    const queryParam = "?limit=10";
    const res = await articlesData.getCountries(queryParam);

    if (res.code !== 200) {
    }
    setCountries(() => res.data);

    // console.log({ res });
  }, []);
  const [cities, setCities] = useState([]);
  useEffect(async () => {
    // const country = selectCountry;
    const queryParam = "?country=" + "&limit=120";
    const res = await articlesData.getCities(queryParam);

    if (res.code !== 200) {
    }
    setCities(() => res.data);

    // console.log({ res });
  }, []);
  const [categories, setCategories] = useState([]);
  useEffect(async () => {
    const queryParam = "?limit=7";
    const res = await articlesData.getCategories(queryParam);

    if (res.code !== 200) {
    }
    setCategories(() => res.data);

    // console.log({ res });
  }, []);

  const categoryName = ["Show All"];
  const categoryNameLenght = categories.length;
  for (var i = 0; i < categoryNameLenght; i++) {
    categoryName.push(categories?.[i].name);
  }

  // filter
  const [selectCountry, setSelectCountry] = useState();
  const [dataSearch, setDataSearch] = useState([]);

  function addCategory(category) {
    setActiveCategory(category);
    setDataSearch([dataSearch[0], dataSearch[1], category]);
    // console.log([dataSearch]);
  }

  let filer;
  if (dataSearch[0] !== undefined && dataSearch[1] !== undefined && dataSearch[2] !== undefined) {
    filer = (articles) => articles.country.name === dataSearch[0] && articles.city.name === dataSearch[1] && articles.category.name === dataSearch[2];
  }
  if (dataSearch[0] !== undefined && dataSearch[1] !== undefined && dataSearch[2] === undefined) {
    filer = (articles) => articles.country.name === dataSearch[0] && articles.city.name === dataSearch[1];
  }
  if (dataSearch[0] !== undefined && dataSearch[1] === undefined && dataSearch[2] === undefined) {
    filer = (articles) => articles.country.name === dataSearch[0];
  }
  if (dataSearch[0] === undefined && dataSearch[2] !== undefined) {
    filer = (articles) => articles.category.name === dataSearch[2];
  }
  if (dataSearch[0] !== undefined && dataSearch[1] === undefined && dataSearch[2] !== undefined) {
    filer = (articles) => articles.country.name === dataSearch[0] && articles.category.name === dataSearch[2];
  }
  const h = filer;

  const countArticle = [];
  // articles.filter(h).map((index) => countArticle.push(index));
  console.log(countArticle.length);

  const [pageNumber, setPageNumber] = useState(0);
  const usersPerPage = 10;
  const pageVisited = pageNumber * usersPerPage;
  const displayUser = articles.slice(pageVisited, pageVisited + usersPerPage).map((article, index) => <CardArticleHorizontal key={article.id} article={article} />);
  const pageCount = Math.ceil(articles.length / usersPerPage);
  const changePage = ({ selected }) => {
    setPageNumber(selected);
  };

  return (
    <div className="articles d-flex flex-column" style={{ marginTop: "6.5rem", gap: "4.5rem" }}>
      <div className="row justify-content-center mt-3">
        <div className="col-lg-6 info-panel">
          {/* <form onSubmit={addSearch} className="row d-flex flexx-row"> */}
          <div className="row">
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
                    setActiveCategory("Show All");
                  }}
                >
                  <option value="">All Country</option>
                  {countries.length
                    ? countries.map((countries, index) => (
                        <option key={countries.id} value={countries.id}>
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
                    setActiveCategory("Show All");
                  }}
                >
                  <option>All City</option>
                  {cities.length
                    ? cities
                        .filter((cities) => cities.countryId === selectCountry)
                        .map((cities, index) => (
                          <option key={cities.id} value={cities.id}>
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

      <div className="container d-flex flex-column gap-5">
        <div className="d-flex flex-wrap justify-content-between align-items-center gap-2 " style={{ borderBottom: "1px grey solid" }}>
          <div className="d-flex flex-wrap gap-4">
            {categoryName.map((categoryName, index) => (
              <div key={categoryName.id} className={`p-2 ${activeCategory === categoryName && "border-bottom-blue"}`}>
                <a href="#" onClick={() => addCategory(categoryName)} className={`text-black text-decoration-none ${activeCategory === categoryName && "text-blue"}`} style={{ fontSize: "18px", color: "black" }}>
                  {categoryName}
                </a>
              </div>
            ))}
          </div>
          <div>
            <div className="dropdown">
              <select
                className="border-none w-100"
                onChange={function (event) {
                  navigate("/articles?orderBy=" + event.target.value);
                  window.location.reload(false);
                }}
                value={orderBy}
              >
                {["Newest", "Popular", "Best"].map((order, index) => (
                  <option key={index} value={order}>
                    {order}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>
        <div className="row g-4 justify-content-center">
          <div className="col-sm-12 col-md-8">
            <div className="flex flex-column gap-4">
              {!dataSearch.length ? (
                <div>{articles.length ? articles.slice(pageVisited, pageVisited + usersPerPage).map((article, index) => <CardArticleHorizontal key={article.id} article={article} />) : "LOADING"}</div>
              ) : (
                <div>{articles.length ? articles.filter(filer).map((article, index) => <CardArticleHorizontal key={article.id} article={article} />) : "LOADING"}</div>
              )}
            </div>
            {!dataSearch.length && (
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
            )}
          </div>
          <div className="d-sm-none d-md-block col-md-4 row g-5">
            <RecommendedTopics />
            <RecommendedArticles />
            {user && (
              <>
                <RecentlySaved />
                <FavoriteArticles />
              </>
            )}
            <RecommendedBuddies context="Recommended Buddies" />
          </div>
        </div>
      </div>
    </div>
  );
}
