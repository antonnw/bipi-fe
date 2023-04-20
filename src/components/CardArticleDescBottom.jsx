import styled from "styled-components";
import { Link } from "react-router-dom";
import blankImg from "../assets/images/404.svg";

const ArticleDescBottom = styled.div`
  width: 150px;
  line-height: 1px;
  overflow: hidden;
  padding: 0;

  p.card-text {
    font-size: 10px;
  }
  .reading-time {
    font-size: 9px;
  }
  .card-title {
    font-size: 11px;
    text-decoration: none;
    overflow: hidden;
    display: -webkit-box;
    -webkit-line-clamp: 2;
    -webkit-box-orient: vertical;
    color: black;
  }
  .image {
    overflow: hidden;
    border-radius: 10px;
    background-color: grey;

    > img {
      object-fit: cover;
    }
  }

  /* Extra small devices (phones, 600px and down) */
  @media only screen and (max-width: 600px) {
    ${"" /* width: 210px; */}
  }

  /* Small devices (portrait tablets and large phones, 600px and up) */
  @media only screen and (min-width: 768px) {
    width: 270px;
    line-height: 5px;

    p.card-text {
      font-size: 16px;
    }
    .reading-time {
      font-size: 12px;
    }
    .card-title {
      font-size: 18px;
    }
  }

  /* Large devices (laptops/desktops, 992px and up) */
  @media only screen and (min-width: 992px) {
    width: 230px;
    p.card-text {
      font-size: 16px;
    }
    .reading-time {
      font-size: 13px;
    }
    .card-title {
      font-size: 20px;
    }
  }

  /* Extra large devices (large laptops and desktops, 1200px and up) */
  @media only screen and (min-width: 1200px) {
    width: 270px;
    p.card-body {
      font-size: 12px;
    }
  }
`;

export function CardArticleDescBottom(props) {
  const { article } = props;
  // console.log(props.article.image)
  // console.log(props.key)
  // setTimeout(() => {
  //   props.setArticlesLength(props.key);
  // }, 1000);
  function isImage(url) {
    return /(.jpg|.jpeg|.png|.webp|.avif|.gif|.svg|_)$/.test(url);
  }
  return (
    <ArticleDescBottom className="card mb-lg-5">
      <div className="image">
        <img src={isImage(article.image) ? article?.image : blankImg} className="card-img-top" alt={props.title ?? "Bipi Article"} />
      </div>
      <div className="card-body ps-2 ps-md-3 pe-1 ">
        <div className="d-flex justify-content-between">
          <p className="card-text fw-normal">
          <Link className="name-user"  onClick={() => (window.location.href = `/user-articles/${article.user.username}`)}>
          {article.user.traveler?.name ?? "not name"}
          </Link>
          
          </p>
          <span className="reading-time d-none d-lg-block">{article.readingTime.text}</span>
        </div>

        <h3 className="card-title">
          <Link className="card-title"  onClick={() => (window.location.href = `/articles/${article.id}`)}>
            {article.title.length >= 60 ? article.title.slice(0, 60).concat("...") : article.title}
          </Link>
        </h3>
        <span className="reading-time d-md-block d-lg-none">{article.readingTime.text}</span>
      </div>
    </ArticleDescBottom>
  );
}
