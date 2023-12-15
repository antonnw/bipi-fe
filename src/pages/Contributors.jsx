/* eslint-disable jsx-a11y/anchor-is-valid */
import { useState, useEffect } from "react";
import { Metadata, Contributor, RecommendedArticles, RecommendedTopics, NoData } from "../components";
import "./style.css";
import blankImg from "../assets/images/404.svg";
import moment from "moment";
import { Link } from "react-router-dom";
import defaultImageUser from "../assets/images/defaultUser.svg";
import styled from "styled-components";
import * as articlesData from "../data/articles";

import { Accordion } from 'react-bootstrap'

const Container = styled.div`
  margin-top: 2.5rem;
  gap: 3.5rem;
  margin-bottom: 6.5rem;

  margin-left: 0;
  margin-right: 0;

  
  @media only screen and (min-width: 500px) {
    margin-left: auto;
    margin-right: auto;
  }

  @media only screen and (min-width: 768px) {
    margin-top: 6.5rem;
  }
`

const ContributorStyle = styled.div`
  display: flex;
  margin-bottom: 10px;
  flex-direction: column;
  justify-content: center;
  cursor: pointer;
  .card-text {
    overflow: hidden;
    display: -webkit-box;
    -webkit-line-clamp: 3;
    -webkit-box-orient: vertical;
    text-align: center;
  }

  .card-title {
    font-weight: 700;
    font-size: 1rem;
    line-height: 21px;
    margin-bottom: 2px;
    text-decoration: none;
    overflow: hidden;
    display: -webkit-box;
    -webkit-line-clamp: 2;
    -webkit-box-orient: vertical;
  }

  .image {
    width: 65px;
    min-width: 65px;
    height: 65px;
    overflow: hidden;
    border-radius: 50%;
    margin-right: 10px;
  }
  .image > img {
    height: 100%;
    width: 100%;
    object-fit: cover;
  }

  /* Small devices (portrait tablets and large phones, 600px and up) */
  @media only screen and (min-width: 768px) {
    .time {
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
    .time {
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
const Profile = styled.div`
  border-radius: 15px;
  transition: 2s;
  margin: 0.5em 0 1.5em;
  box-shadow: rgba(0, 0, 0, 0.1) -1px 4px 15px, rgba(0, 0, 0, 0.05) 0px -2px 5px;

  .image {
    width: 120px;
    height: 120px;
    min-width: 120px;
    border-radius: 50%;
    overflow: hidden;
    margin-right: 20px;
  }
  .image > img {
    height: 100%;
    width: 100%;
    object-fit: cover;
  }
  .username {
    font-weight: 500;
    font-size: 16px;
  }
  .name {
    font-size: 24px;
    line-height: 21px;
    margin-bottom: 6px;
  }
  .text-occupation {
    font-weight: 600;
    font-size: 14px;
  }
  .text-bio {
    font-size: 14px;
  }
  a {
    text-decoration: none;
    font-size: 14px;
    display: block;
    margin-top: 10px;
  }
  .bio {
    overflow: hidden;
    display: -webkit-box;
    -webkit-line-clamp: 2;
    -webkit-box-orient: vertical;
  }
  .engagement > div {
    margin: 0 2em;
  }
  .number {
    font-size: 28px;
  }

  /* Extra small devices (phones, 600px and down) */
  @media only screen and (max-width: 600px) {
    flex-wrap: wrap;

    .image {
      width: 90px;
      height: 90px;
      min-width: 90px;
      margin-bottom: 15px;
      margin: 1em;
    }
    .profile {
      margin: 0 1em;
    }

    .image > img {
      text-align: center;
    }
  }

  /* Small devices (portrait tablets and large phones, 600px and up) */
  @media only screen and (min-width: 768px) {
    justify-content: space-between;
    padding: 1.5em;

    .image {
      width: 100px;
      height: 100px;
      min-width: 100px;
    }
    .username {
      font-size: 16px;
    }
    .name {
      font-size: 18px;
    }
    .number {
      font-size: 22px;
    }
    .text-occupation {
      font-size: 16px;
    }
    a {
      font-size: 16px;
    }
    .engagement > div {
      margin: 0 0.8em;
    }
  }

  /* Large devices (laptops/desktops, 992px and up) */
  @media only screen and (min-width: 992px) {
    .image {
      width: 140px;
      height: 140px;
      min-width: 140px;
      margin-right: 20px;
    }
    .username {
      font-size: 18px;
      margin-top: 6px;
    }
    .name {
      font-size: 28px;
      margin-bottom: 0.5em;
    }
    .number {
      font-size: 34px;
    }
    .text-occupation {
      font-size: 16px;
    }
    a {
      font-size: 16px;
    }
    .engagement > div {
      margin-right: 2em;
    }
    .engagement > p {
      font-size: 28px;
    }
  }
`;
const Card = styled.div`
  @import url("https://fonts.googleapis.com/css2?family=DM+Sans:wght@500&family=Kanit&family=Press+Start+2P&display=swap");
  font-family: "DM Sans", sans-serif;
  display: flex;
  margin-bottom: 10px;
  .card-text {
    overflow: hidden;
    display: -webkit-box;
    -webkit-line-clamp: 3;
    -webkit-box-orient: vertical;
  }
  .time {
    font-weight: 400;
    font-size: 14px;
    line-height: 24px;
    color: #393939;
    margin-bottom: 0;
    margin-top: -5px;
  }
  .card-title {
    font-weight: 700;
    font-size: 1rem;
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
    width: 65px;
    min-width: 65px;
    height: 55.3px;
    overflow: hidden;
    border-radius: 8px;
    margin-right: 10px;
  }
  .image > img {
    height: 100%;
    width: 100%;
    object-fit: cover;
  }

  /* Small devices (portrait tablets and large phones, 600px and up) */
  @media only screen and (min-width: 768px) {
    .time {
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
    .time {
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

export function Contributors() {
  const [contributors, setContributors] = useState([]);
  const [contributor, setContributor] = useState();

  useEffect(() => {
    const getContributors = async () => {
      const queryParam = "";
      const res = await articlesData.getContributors(queryParam);

      if (res.code !== 200) {
      }

      const filteredContributors = res.data.filter(contributor => contributor.articles.length > 0);

      setContributors(filteredContributors);
      
      if (filteredContributors.length > 0) {
        setContributor(filteredContributors[0]);
      }
    };

    getContributors();
  }, []);

  function isImage(url) {
    return /(.jpg|.jpeg|.png|.webp|.avif|.gif|.svg|_)$/.test(url);
  }
  function kFormatter(num) {
    return Math.abs(num) > 999 ? Math.sign(num) * (Math.abs(num) / 1000).toFixed(1) + "K" : Math.sign(num) * Math.abs(num);
  }
  const [readMore, setReadMore] = useState(false);

  return (
    <Container className="articles d-flex flex-column container">
      <Metadata page={window.location.href} isPublic={true} />

      <div className="row justify-content-center">
        <div className="col-sm-12 col-md-7">
          <h1 className="section-title">Buddies</h1>
          <h4 className="pt-2">Popular Contributors</h4>
          <div className="flex flex-column pt-2">
            <div className="d-flex scroll gap-4">
              {contributors.length
                ? contributors.map((contributor, index) => (
                    <ContributorStyle key={index} onClick={() => setContributor(contributor)}>
                      <div className="image mt-1">
                        <img src={!isImage(contributor?.traveler?.image) ? defaultImageUser : contributor?.traveler?.image} alt={contributor.imageCaption} width="70px" height="60px" />
                      </div>
                      <div className="card-text mt-1">
                        <p className="card-title">{contributor.traveler.name}</p>
                      </div>
                    </ContributorStyle>
                  ))
                : <NoData />}
            </div>
            <Profile>
              <div className="d-flex align-items-center d-lg-none p-2">
                <div className="image">
                  <img src={contributor?.traveler?.image ? contributor?.traveler?.image : defaultImageUser} width="150px" height="150px" alt={contributor?.traveler?.name}/>
                </div>
                <div className="d-flex engagement">
                  <div className="text-center ">
                    <div className="number pb-1">{contributor?.articleTotal > 0 ? kFormatter(contributor?.articleTotal) : 0}</div>
                    <p>Post</p>
                  </div>
                  <div>
                    <div className="number text-center pb-1">{contributor?.articleLikes > 0 ? kFormatter(contributor?.articleLikes) : 0}</div>
                    <p>Likes</p>
                  </div>
                </div>
              </div>
              <div className="d-lg-flex pt-md-4">
                <div className="profile col-lg-5 pe-3 mb-3 mb-lg-0">
                  <div className="d-none  d-lg-block">
                    <div className="image">
                      <img src={contributor?.traveler?.image ? contributor?.traveler?.image : defaultImageUser} width="150px" height="150px" alt={contributor?.traveler?.name} />
                    </div>
                    <div className="d-flex engagement ">
                      <div className="text-center ">
                        <div className="number pb-1">{contributor?.articleTotal > 0 ? kFormatter(contributor?.articleTotal) : 0}</div>
                        <p>Post</p>
                      </div>
                      <div>
                        <div className="number text-center pb-1">{contributor?.articleLikes > 0 ? kFormatter(contributor?.articleLikes) : 0}</div>
                        <p>Likes</p>
                      </div>
                    </div>
                  </div>
                  <Link to={`/user-articles/${contributor?.username}`} className="text-decoration-none">
                    <h2 className="name text-decoration-underline ps-2 ps-md-0">{contributor?.traveler?.name}</h2>
                  </Link>

                  {/* <span className="pb-1 text-occupation">{contributor?.traveler?.occupation === null ? "traveler" : contributor?.traveler?.occupation} </span> */}
                  <div>
                    <h4 className="text-bio ps-2 ps-md-0">{contributor?.traveler?.bio}</h4>
                  </div>
                </div>
                <div className="bd-highlight p-3" style={{ backgroundColor: "#eee", borderRadius: "15px", width: "100%" }}>
                  <h5>Popular Article</h5>
                  {contributor?.articles.length
                    ? contributor?.articles.map((article, index) => (
                        <Card key={index}>
                          <div className="image mt-3">
                            <img src={!isImage(article.image) ? blankImg : article.image} alt={article.imageCaption} width="70px" height="60px" />
                          </div>
                          <div className="card-text">
                            <p className="card-title">
                              <Link to={`/articles/${article.slug}`} className="card-title">
                                {article.title}
                              </Link>
                            </p>
                            <p className="time">{moment(article.updatedAt).format("MMM D, YYYY")}</p>
                          </div>
                        </Card>
                      ))
                    : <NoData IsBgGray={true} />}
                </div>
              </div>
            </Profile>
          </div>
          <h4 className="pt-2">Suggested Contributors</h4>
          <div className="flex flex-column pt-2">
            <Accordion>
              {contributors.length 
              ? contributors.map((contributor, index) => <Contributor key={index} index={index} contributor={contributor} article={contributor.articles} />) 
              : <NoData />
              }
            </Accordion>

          </div>
        </div>
        <div className="col-md-4 mt-0 ">
          <RecommendedTopics />
          <RecommendedArticles />
        </div>
      </div>
    </Container>
  );
}
