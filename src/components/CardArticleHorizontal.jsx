import blankImg from "../assets/images/404.svg";
import { Link } from "react-router-dom";
import moment from "moment";
import styled from "styled-components";
import { ImageComponent } from "./Image/index";

import { truncateContent } from "../utils/truncateString";

const ArticleStyle = styled.div`
  @import url("https://fonts.googleapis.com/css2?family=DM+Sans:wght@500&family=Kanit&family=Press+Start+2P&display=swap");

  // max-height: 135px;
  overflow: hidden;
  padding-right: 1rem;

  .innerContainer {
    display: flex;
    flex-direction: row;
    justify-content: space-between;
    gap: 1rem;
  }

  .image-section {
    width: 30%;
    flex-shrink: 0;
    overflow: hidden;
    border: 1px solid rgba(0, 0, 0, 0.3);
    border-radius: 8px;
    position: relative;
  }

  .card-body {
    width: 70%;
  }

  p .card-title .cart-text {
    font-family: "DM Sans", sans-serif;
  }
  img {
    aspect-ratio: 1/1;
    width: 100%;
    height: 100%;
    object-fit: cover;
  }

  .card-title {
    font-size: 13px;
    text-decoration: none;
    overflow: hidden;
    display: -webkit-box;
    -webkit-line-clamp: 2;
    -webkit-box-orient: vertical;
  }
  .card-text {
    font-size: 11px;
  }
  .card-text.date {
    font-size: 11px;
    font-weight: bolder;
  }

  .card-body {
    overflow: hidden;
  }

  .content { 
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  
  @media only screen and (min-width: 450px) {
    .image-section {
      width: 28%;
    }
    .card-body {
      width: 72%;
    }
  }

  /* Small devices (portrait tablets and large phones, 600px and up) */
  @media only screen and (min-width: 768px) {
    .card-title {
      font-size: 13px;
    }
    .card-text {
      font-size: 12px;
    }
  }

  /* Large devices (laptops/desktops, 992px and up) */
  @media only screen and (min-width: 992px) {
    .card-title {
      font-size: 20px;
      margin-top: -3px;
    }
    .card-text {
      font-size: 14px;
    }
    
    .image-section {
      width: 25%;
    }

    .card-body {
      width: 75%;
    }
  }


`;
export function CardArticleHorizontal(props) {
  const { article, type } = props;
  function isImage(url) {
    return /(.jpg|.jpeg|.png|.webp|.avif|.gif|.svg|_)$/.test(url);
  }


  return (
    <ArticleStyle className="mb-4">
      <div className="innerContainer">
        <div className="image-section">
          <ImageComponent src={!isImage(article.image) ? blankImg : article.image} alt={article.imageCaption} />
        </div>

        <div className="card-body">
          {type === "article" || type === "article-list" ? (
            <span className="card-text">
              <span className="fw-bolder">{article.user?.traveler?.name}</span> - {article.readingTime.text}
            </span>
          ) : (
            ""
          )}

          <Link to={`/articles/${article.slug}`} className="text-decoration-none">
            <h3 className="card-title ">{article.title}</h3>
          </Link>

          {type === "news" || type === "news-home" ? <span className="card-text date"> {moment(article.updatedAt).format("MMM D, YYYY")}</span> : ""}
          <div className={`card-text content ${type === "news-home" && ""}`} dangerouslySetInnerHTML={{__html: truncateContent(article.content, 120) }} />
        </div>
      </div>
    </ArticleStyle>
  );
}
