import styled from "styled-components";
import { Link } from "react-router-dom";
import blankImg from "../assets/images/404.jpg";

const StyledInner = styled.div`
  overflow: hidden;
  border-radius: 10px;
  ${'' /* width: 270px;
  height: 180px; */}
  background-color: grey;

  > img {
    ${'' /* width: 100%; */}
    height:100%;
  object-fit:cover;

  }
`;

const ArticleDescBottom = styled.div`
  width: 190px;
  line-height: 5px;
  overflow:hidden;

  p.card-text {
    font-size: 12px;
  }
  .reading-time {
    font-size: 9px;
  }
  .card-title {
    font-size: 14px;
    text-decoration: none;
  }

  /* Extra small devices (phones, 600px and down) */
  @media only screen and (max-width: 600px) {
    width: 210px;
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
    return /\.(jpg|jpeg|png|webp|avif|gif|svg)$/.test(url);
  }
  return (
    <div className="row ">
      <div className="col">
        <ArticleDescBottom className="card">
          <StyledInner>
            <img src={isImage(article.image) ? article?.image : blankImg} className="card-img-top" alt={props.title ?? "article"} />
          </StyledInner>
          <div className="card-body">
            <div className="d-flex justify-content-between">
              <p className="card-text fw-normal">{article.user.traveler?.name ?? "not title"}</p>
              <span className="reading-time d-none d-lg-block">{article.readingTime.text}</span>
            </div>

            <h5 className="card-title">
              <Link className="card-title" to={`/articles/${article.id}`}>
                {" "}
                {article.title.length >= 60 ? article.title.slice(0, 60).concat("...") : article.title}
              </Link>
            </h5>
            <span className="reading-time d-md-block d-lg-none">{article.readingTime.text}</span>
          </div>
        </ArticleDescBottom>
      </div>
    </div>
  );
}
