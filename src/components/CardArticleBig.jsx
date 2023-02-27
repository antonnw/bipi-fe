import styled from "styled-components";
import { Link } from "react-router-dom";
import { Like, Save, ButtonModal, ShareModal } from "../components";
const WishListContainer = styled.div`
  position: absolute;
  top: 5px;
  right: 5px;
`;

export function CardArticleBig(props) {
  const { article } = props;

  return (
    <div id="popular-articles">
      {/* big content */}
      <div className="card border-none" style={{ boxShadow: "none" }}>
        <h3>
          <Link to={`/articles/${article.id}`}>{article.title} </Link>
        </h3>
        <div
          style={{
            overflow: "hidden",
            borderRadius: "3%",
          }}
        >
          <img src="https://source.unsplash.com/400x300?article" className="card-img-top" alt={article.imageCaption} />
          <div
            style={{
              backgroundColor: "orange",
              color: "white",
              position: "absolute",
              top: "10px",
            }}
          ></div>
        </div>
        <div className="card-body pe-0">
          <p className="card-text">{article.content.substring(0, 150)}...</p>
          <div className="d-flex justify-content-between">
            <div>
              <p className="">
                {article.category?.name} - <span className="fw-light">{"props.readTime"}</span>
              </p>
            </div>
            <div className="d-flex">
              <div className="ml-2 p-2 px-3">
                <Like id={article.id} />
              </div>
              <div className="p-2 px-3">
                <Save id={article.id} />
              </div>
              <div className="p-2 px-3" style={{ color: "#5A5A5A" }}>
                <a href="#shareModal" style={{ color: "#000000" }} className="bg-black" data-bs-toggle="modal" type="button">
                  <i className="fa-sharp fa-xl fa-solid fa-paper-plane"></i>
                </a>
                {/* <ButtonModal url="#authModal" text="Sign In" /> */}
              </div>
            </div>
          </div>
        </div>
      </div>
      <ShareModal articleTitle={article.title} />
    </div>
  );
}
