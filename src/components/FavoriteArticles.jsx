import axios from "axios";
import { useState, useEffect, useContext } from "react";
import * as articlesData from "../data/articles";
import jwtInterceptor from "./shared/jwtInterceptor";
import styled from "styled-components";
import blankImg from "../assets/images/404.svg";
import { Link } from "react-router-dom";
import AuthContext from "./../components/shared/AuthContext";

const Title = styled.h4`
  @import url("https://fonts.googleapis.com/css2?family=DM+Sans:wght@500&family=Kanit&family=Press+Start+2P&display=swap");

  font-family: "DM Sans", sans-serif;
  font-size: 20px;
  padding-bottom: 0.5em;

  /* Small devices (portrait tablets and large phones, 600px and up) */
  @media only screen and (min-width: 768px) {
    font-size: 16px;
  }

  /* Large devices (laptops/desktops, 992px and up) */
  @media only screen and (min-width: 992px) {
    font-size: 24px;
  }
`;

const Card = styled.div`
  @import url("https://fonts.googleapis.com/css2?family=DM+Sans:wght@500&family=Kanit&family=Press+Start+2P&display=swap");

  font-family: "DM Sans", sans-serif;
  display: flex;
  .card-text {
    overflow: hidden;
    display: -webkit-box;
    -webkit-line-clamp: 3;
    -webkit-box-orient: vertical;
  }
  .username {
    font-weight: 400;
    font-size: 14px;
    line-height: 24px;
    color: #393939;
    margin-bottom: 0;
  }
  .card-title {
    font-weight: 700;
    font-size: 16px;
    line-height: 21px;
    margin-bottom: 2px;
    text-decoration: none;
    overflow: hidden;
    display: -webkit-box;
    -webkit-line-clamp: 2;
    -webkit-box-orient: vertical;
  }
  .reading-time {
    font-weight: 400;
    font-size: 12px;
    line-height: 24px;
    color: rgba(57, 57, 57, 0.6);
  }
  .image {
    width: 70px;
    min-width: 70px;
    height: 60.3px;
    overflow: hidden;
    border-radius: 5px;
    margin-right: 10px;
  }
  .image > img {
    height: 100%;
    width: 100%;
    object-fit: cover;
  }

  /* Small devices (portrait tablets and large phones, 600px and up) */
  @media only screen and (min-width: 768px) {
    .username {
      font-size: 14px;
    }
    .card-title {
      font-size: 14px;
    }
    .reading-time {
      font-size: 12px;
    }
  }

  /* Large devices (laptops/desktops, 992px and up) */
  @media only screen and (min-width: 992px) {
    .username {
      font-size: 14px;
    }
    .card-title {
      font-size: 16px;
    }
    .reading-time {
      font-size: 12px;
    }
  }
`;

const SeeAll = styled.a`
  @import url("https://fonts.googleapis.com/css2?family=DM+Sans:wght@500&family=Kanit&family=Press+Start+2P&display=swap");

  font-family: "DM Sans", sans-serif;

  font-size: 14px;
  font-weight: 400;
  text-decoration: none;

  @media only screen and (min-width: 992px) {
    font-size: 16px;
  }
`;

export function FavoriteArticles(props) {
  const [articles, setArticles] = useState([]);

  const token = JSON.parse(localStorage.getItem("tokens"))?.data.access_token;
  // useEffect(() => {
  //   axios.defaults.headers.common["Authorization"] = `Bearer ${token}`;
  //   await axios.get("http://localhost:3000/liked/articles?limit=100")
  //   .then((response) => setArticles(response?.data));

  // }, [token]);
  useEffect(() => {
    async function fetchData() {
      axios.defaults.headers.common["Authorization"] = `Bearer ${token}`;
      // You can await here
      const response = await axios.get("http://localhost:3000/liked/articles?limit=5").then((response) => setArticles(response?.data));
      return response;
    }
    fetchData();
  }, [token]);
  function isImage(url) {
    return /(.jpg|.jpeg|.png|.webp|.avif|.gif|.svg|_)$/.test(url);
  }
  console.log(articles);
  const { user } = useContext(AuthContext);

  return (
    <>
      {user && (
        <div className="col-12 mt-5">
          <Title>Favorite Articles</Title>
          <div className="d-flex flex-column gap-3">
            {articles?.data?.length
              ? articles?.data?.map((article, index) => (
                  <Card key={index}>
                    <div className="image mt-1 d-md-none d-lg-block">
                      <img src={!isImage(article.image) ? blankImg : article.image} alt={article.imageCaption} />
                    </div>
                    <div className="card-text">
                      <p className="username">
                        {article.user.traveler?.name} - <span className="reading-time">{article.readingTime.text}</span>
                      </p>
                      <p className="card-title">
                        <Link to={`/articles/${article.id}`} className="card-title">
                          {article.title}
                        </Link>
                      </p>
                    </div>
                  </Card>
                ))
              : ""}

            <SeeAll href="#">See All</SeeAll>
          </div>
        </div>
      )}
    </>
  );
}
