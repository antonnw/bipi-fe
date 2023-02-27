/* eslint-disable jsx-a11y/anchor-is-valid */
import { useState, useEffect } from "react";
import { CardArticleBig, Button, SearchBar, RecommendedBuddies } from "../components";
import "./style.css";
import * as articlesData from "../data/articles";
import { json, useParams, useNavigate } from "react-router-dom";
import ReactPaginate from "react-paginate";

export function UserArticles() {
  const params = useParams();
  const navigate = useNavigate();
  const queryParameters = new URLSearchParams(window.location.search);
  const search = queryParameters.get("search");
  const [activeCategory, setActiveCategory] = useState();
  const orderBy = queryParameters.get("orderBy");
  const [userProfile, setUserProfile] = useState([]);
  useEffect(async () => {
    const queryParam = "/" + params.username;
    const res = await articlesData.getArticlesUser(queryParam);

    if (res.code !== 200) {
    }
    setUserProfile(() => res.data);

    console.log({ res });
  }, []);

  const [articlesUser, setArticlesUser] = useState([]);
  useEffect(async () => {
    let queryParam;
    if (search !== null) {
      queryParam = "?createdByUser=" + params.username + "&limit=200&" + "search=" + search;
    }
    if (search === null && orderBy === null) {
      queryParam = "?createdByUser=" + params.username + "&limit=200&";
    }
    if (orderBy === "Newest") {
      queryParam = "?createdByUser=user-jvtn461CVvlyTk9FKcg4&order=desc&limit=100";
    }
    if (orderBy === "Best") {
      queryParam = "?createdByUser=user-jvtn461CVvlyTk9FKcg4&orderBy=likes&order=desc&limit=100";
    }
    if (orderBy === "Popular") {
      queryParam = "?createdByUser=user-jvtn461CVvlyTk9FKcg4&orderBy=views&order=desc&limit=100";
    }
    const res = await articlesData.getArticles(queryParam);
    if (res.code !== 200) {
    }
    setArticlesUser(() => res.data);
    console.log({ res });
  }, []);

  const countArticle = [];
  articlesUser.map((index) => countArticle.push(index));
  // console.log(countArticle);
  const [pageNumber, setPageNumber] = useState(0);
  const usersPerPage = 10;
  const pageVisited = pageNumber * usersPerPage;
  const pageCount = Math.ceil(countArticle.length / usersPerPage);
  const changePage = ({ selected }) => {
    setPageNumber(selected);
  };

  return (
    <div className="articles d-flex flex-column" style={{ marginTop: "6.5rem", gap: "4.5rem" }}>
      <div className="container d-flex flex-column gap-5">
        <h1>{userProfile.traveler?.name}</h1>
        <div className="d-flex align-items-center gap-3">
          {["Newest", "Popular", "Best"].map((order, index) => (
            <Button
              key={index}
              text={order}
              colorBg={order === orderBy ? "black" : "white"}
              colorText={order === orderBy ? "white" : "black"}
              onClick={() => {
                navigate("/user-articles/" + userProfile.username + "?orderBy=" + order);
                window.location.reload(false);
              }}
            />
          ))}

          {/* <div className={`p-2 ${activeCategory === orderBy && "border-bottom-blue"}`}>
                <a href="#" onClick={() => navigate('/articles?orderBy='+orderBy)} className={`text-black text-decoration-none ${activeCategory === orderBy && "text-blue"}`} style={{ fontSize: "18px", color: "black" }}>
                  {orderBy}
                </a>
              </div> */}
        </div>

        <div className="row g-4 justify-content-between">
          <div className="col-sm-12 col-md-7">
            <div className="flex flex-column gap-4">{countArticle !== 0 ? articlesUser.slice(pageVisited, pageVisited + usersPerPage).map((article, index) => <CardArticleBig key={article.id} article={article} />) : "LOADING"}</div>
            <ReactPaginate
              previousLabel={"<"}
              nextLabel={">"}
              pageCount={pageCount}
              onPageChange={changePage}
              containerclassName={"paginationBttns"}
              previousLinkclassName={"previousBttn"}
              nextLinkclassName={"nextBttn"}
              disabledclassName={"paginationDisabled"}
              activeclassName={"paginationActive"}
            />
          </div>
          <div className="d-sm-none d-md-block col-md-4 row">
            <img src="https://source.unsplash.com/400x400?people" style={{ width: "150px", borderRadius: "50%" }} />
            <h4 className="pt-3">{userProfile.traveler?.name}</h4>
            <p>
              {userProfile.traveler?.occupation === null && "traveler"} <br />
              <small>{userProfile.traveler?.bio}</small>
            </p>
            <h6>{userProfile.articles?.length} Post</h6>
            <SearchBar placeholder="Search Posts" />
            <div className="col-12 mt-5">
              <div className="d-flex flex-column gap-3">
                <RecommendedBuddies context="Blogs Like this One" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
