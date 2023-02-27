import blankImg from "../assets/images/404.jpg";
import { Link } from "react-router-dom";
import moment from "moment";
import styled from "styled-components";

const ArticleStyle = styled.div`
  @import url("https://fonts.googleapis.com/css2?family=DM+Sans:wght@500&family=Kanit&family=Press+Start+2P&display=swap");
  p .card-title .cart-text {
    font-family: "DM Sans", sans-serif;
  }
  img {
    width: 120px;
    height:86px;
    border-radius:10px;
  }
  img.news-home {
    width: 120px;
    height:86px;
    border-radius:8px;
  }

  .card-title {
    font-size: 14px;
    text-decoration: none;
  }
  .card-text {
    font-size: 11px;
  }

  .card-body {
    padding-right: 15px;
  }

  /* Extra small devices (phones, 600px and down) */
  @media only screen and (max-width: 600px) {
  }

  /* Small devices (portrait tablets and large phones, 600px and up) */
  @media only screen and (min-width: 768px) {
    .card-title {
      font-size: 15px;
    }
    .card-text {
    font-size: 12px;
  }
  img {
    width: 110px;
    height:65px;
  }
  img.news-home {
    width: 100px;
    height:71px;
    border-radius:8px;
  }
  }

  /* Large devices (laptops/desktops, 992px and up) */
  @media only screen and (min-width: 992px) {
    .card-title {
      font-size: 20px;
    }
    .card-text {
    font-size: 15px;
  }
  a > img {
    width: 100%;
  }
  a .news-home {
    width: 150px;
    height:200px;
    border-radius:8px;
    overflow:hidden;
    display:block;
  }
  }
  

  /* Extra large devices (large laptops and desktops, 1200px and up) */
  @media only screen and (min-width: 1200px) {
  }
`;
export function CardArticleHorizontal(props) {
  const { article, type } = props;
  function isImage(url) {
    return /\.(jpg|jpeg|png|webp|avif|gif|svg)$/.test(url);
  }

  // 👇️ true
  console.log(isImage(article.image));
  const lorem = " Lorem ipsum dolor sit amet consectetur, adipisicing elit. Cupiditate nobis delectus commodi atque, et eveniet quae iste reprehenderit adipisci asperiores, consequatur laboriosam corrupti explicabo molestias ad dignissim";

  return (
    <ArticleStyle className="border-none mb-3">
      <div className="d-flex justify-content-between row">
        <div className="col-4 ">
          <a href="#" className={`${type === "news-home" && "news-home"}`}>
            <img  src={!isImage(article.image) ? blankImg : article.image} alt={article.imageCaption} />
          </a>
        </div>
        <div className="col-8">
          <div className="card-body">
            <h5 className="card-title">
              <Link to={`/articles/${article.id}`} className="card-title">
                {article.title}
              </Link>
              {type !== "news" || type !== "news-home"  && <span className="card-text"> - {article.readingTime.text}</span>}
            </h5>
            {type === "news" || type === "news-home" && <span className="card-text"> {moment(article.createdAt).format("MMM D, YYYY")}</span>}
            {<p className={`card-text ${type === "news-home" && "d-md-none"}`}>{lorem.substring(0, 100)}...</p>}
            {/* <p className="card-text">{article.content.substring(0, 100)}</p> */}
          </div>
        </div>
      </div>
    </ArticleStyle>
  );
}
