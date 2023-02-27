import styled from "styled-components";
import { Link } from "react-router-dom";
import { Like, Save, ButtonModal, ShareModal } from "../components";
import { Label } from "./label/Label";
import blankImg from "../assets/images/404.jpg";

const WishListContainer = styled.div`
  position: absolute;
  top: 5px;
  right: 5px;
`;
const ArticleDescTop = styled.div`
  width: 190px;

  .card-title {
    font-size: 14px;
    text-decoration: none;
  }
  .inner{
    position: relative;
    width:200px;
    height:130px;
    overflow:hidden;

    >img{
      width:100%;
      height:100%
    }
  }

  /* Extra small devices (phones, 600px and down) */
  @media only screen and (max-width: 600px) {
    width: 210px;
  }

  /* Small devices (portrait tablets and large phones, 600px and up) */
  @media only screen and (min-width: 768px) {
    width: 270px;
    line-height: 5px;

    .card-title {
      font-size: 18px;
    }
  }

  /* Large devices (laptops/desktops, 992px and up) */
  @media only screen and (min-width: 992px) {
    width: 230px;

    .card-title {
      font-size: 20px;
      padding-top: 5px;
    }
  }

  /* Extra large devices (large laptops and desktops, 1200px and up) */
  @media only screen and (min-width: 1200px) {
    width: 270px;
  }
`;

export function CardArticleDescTop(props) {
  const { article } = props;
  function isImage(url) {
    return /\.(jpg|jpeg|png|webp|avif|gif|svg)$/.test(url);
  }
  return (
    <div className="row ">
      <div className="col">
        <ArticleDescTop className="card" style={{ boxShadow: "none" }}>
          <div className="card-body ps-2">
            <Label circle={"circle-blue"} label={"label-link-blue"} text={article.category.name} />
            <h5 className="card-title">
              <Link className="card-title" to={`/articles/${article.id}`}>
                {article.title}{" "}
              </Link>
            </h5>
          </div>
          <div className="inner" >
            <img src={!isImage(article.image) ? blankImg : article.image} className="card-img-top" alt={"props.title"} />
            <WishListContainer className="rounded-circle">
              <Like id={article.id} />
            </WishListContainer>
          </div>
        </ArticleDescTop>
      </div>
    </div>
  );
}
