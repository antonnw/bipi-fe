import blankImg from "../assets/images/404.svg";
import { Link } from "react-router-dom";
import moment from "moment";
import styled from "styled-components";

const ArticleStyle = styled.div`
  @import url("https://fonts.googleapis.com/css2?family=DM+Sans:wght@500&family=Kanit&family=Press+Start+2P&display=swap");
  p .card-title .cart-text {
    font-family: "DM Sans", sans-serif;
  }
  img {
    height: 100%;
    width: 100%;
    object-fit: cover;
  }
  .news-home {
    width: 110px;
    aspect-ratio: 3/2;
    border-radius: 10px;
    overflow: hidden;
    display: block;
  }
  .article-img {
    width: 110px;
    aspect-ratio: 3/2;
    border-radius: 10px;
    overflow: hidden;
    display: block;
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
    padding-right: 15px;
    overflow: hidden;
    max-height: 73.3px;
  }

  .content { 
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  /* Small devices (portrait tablets and large phones, 600px and up) */
  @media only screen and (min-width: 768px) {
    .card-title {
      font-size: 13px;
    }
    .card-text {
      font-size: 12px;
    }
    .news-home {
      width: 110px;
      height: 80.3px;
    }
    .article {
      width: 110px;
      height: 76.3px;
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
    .news-home {
      width: 130px;
      height: 110px;
      margin-left: 20px;
    }
    .article-img {
      width: 185px;
      height: 120px;
    }
    .card-body {
      max-height: 113.3px;
    }
  }


`;
export function CardArticleHorizontal(props) {
  const { article, type } = props;
  function isImage(url) {
    return /(.jpg|.jpeg|.png|.webp|.avif|.gif|.svg|_)$/.test(url);
  }

  const truncateContent = (content, maxCharCount) => {
    if (content.length > maxCharCount) {
      return content.slice(0, maxCharCount) + '...';
    }
    return content;
  };

  return (
    <ArticleStyle className="border-none mb-4">
      <div className="d-flex justify-content-between">
        <div className="pe-3">
          <span className={`${type === "news-home" && "news-home"} ${type === "news" || type === "article-list" || type === "article" ? "article-img" : ""}`}>
            <img src={!isImage(article.image) ? blankImg : article.image} alt={article.imageCaption} height="180px" width="270px" />
          </span>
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
          {/* {<p className={`card-text ${type === "news-home" && ""} `}>{article.content}...</p>} */}
          <div className={`card-text content ${type === "news-home" && ""}`} dangerouslySetInnerHTML={{__html: truncateContent(article.content, 150) }} />
        </div>
      </div>
    </ArticleStyle>
  );
}
