/* eslint-disable jsx-a11y/anchor-is-valid */
import { useState, useEffect } from "react";
import { CardArticleBig, Button, SearchBar, RecommendedBuddies, UserArticle } from "../components";
import "./style.css";
import * as articlesData from "../data/articles";
import { json, useParams, useNavigate } from "react-router-dom";
import ReactPaginate from "react-paginate";
import axios from "axios";
import styled from "styled-components";
import defaultImageUser from "../assets/images/defaultUser.png";

const ButtonPlus = styled.a`
  background: transparent;
  border-radius: 20%;
  border: 2px solid gray;
  ${"" /* color: palevioletred; */}
  font-size: 2rem;
  padding: 0 1vmax 4px;
  text-decoration: none;
  color: black;

  &:hover {
    background-color: black;
    color: white;
  }

  @media (max-width: 768px) {
    font-size: 0.5rem;
  }
`;

export function UserProfile() {
  const params = useParams();
  const navigate = useNavigate();
  const queryParameters = new URLSearchParams(window.location.search);
  const search = queryParameters.get("search");
  const [activeCategory, setActiveCategory] = useState();
  const orderBy = queryParameters.get("orderBy");
  const [userProfile, setUserProfile] = useState([]);
  const token = JSON.parse(localStorage.getItem("tokens")).data.access_token;
  useEffect(() => {
    async function fetchData() {
      axios.defaults.headers.common["Authorization"] = `Bearer ${token}`;
      // You can await here
      const response = await axios.get("http://localhost:3000/users/account/articles").then((response) => setUserProfile(response.data));
      return response;
    }
    fetchData();
  }, [token]);
  console.log(userProfile.data)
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
        <div className="row mb-4">
          <div className="col-3">
            <img src={userProfile?.data?.traveler?.image !== null && userProfile.data?.traveler !== null ? userProfile.data?.traveler?.image : defaultImageUser} style={{ width: "250px", height: "250px", borderRadius: "50%" }} />
          </div>
          <div className="col-8">
            <h1 className="pt-3">{userProfile.data?.traveler?.name}</h1>
            <h3>
              {params.username} <br /> <br />
              {userProfile.data?.traveler?.occupation === null && "traveler"} <br />
              <small className="pt-3 pb-5">{userProfile.data?.traveler?.bio}</small>
            </h3>
            <h3>
              <a href="/settings">Edit Profile</a>
            </h3>
          </div>
          <hr className="mt-5"></hr>
        </div>

        <div className="row g-4 justify-content-between">
          <div className="col-sm-12 col-md-7">
            <div className="d-flex mb-4 align-items-center gap-3 justify-content-between">
              <div className="gap-3 d-flex">
                {["Newest", "Popular", "Best"].map((order, index) => (
                  <Button
                    key={index}
                    text={order}
                    colorBg={order === orderBy ? "black" : "white"}
                    colorText={order === orderBy ? "white" : "black"}
                    onClick={() => {
                      navigate("/user-profile/" + params.username + "?orderBy=" + order);
                      window.location.reload(false);
                    }}
                  />
                ))}
              </div>

              <ButtonPlus href="/post?mode=add">&#43;</ButtonPlus>
            </div>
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
            <h5>{articlesUser.length} Post</h5>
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
