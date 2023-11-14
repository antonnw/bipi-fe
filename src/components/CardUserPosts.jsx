import { useEffect } from "react"
import blankImg from "../assets/images/404.svg";
import styled from "styled-components";
import { Link } from "react-router-dom";
import moment from "moment";
import { ImageComponent } from '../components'

const DeleteButton = styled.i`
  cursor: pointer;
  color: black;
  font-size: 12px;
  &:hover {
    color: #de493c;
  }
  @media only screen and (min-width: 992px) {
    font-size: 14px;
  }
`;
const ChartButton = styled.i`
  cursor: pointer;
  color: black;
  font-size: 12px;

  &:hover {
    color: #4b6cc9;
  }
  @media only screen and (min-width: 992px) {
    font-size: 14px;
  }
`;
const EditButton = styled.i`
  cursor: pointer;
  color: black;
  font-size: 12px;

  &:hover {
    color: #c4701b;
  }
  @media only screen and (min-width: 992px) {
    font-size: 14px;
  }
`;

const RestoreButton = styled.button`
  // cursor: pointer;
  color: black;
  // font-size: 12px;
  border: 0;
  background: red;
  padding: 0;
  height: 0;
  
  position: relative;
  display: inline-block;

  .tooltip-text {
    visibility: hidden;
    width: fit-content;
    background-color: #333;
    color: #fff;
    text-align: center;
    border-radius: 6px;
    padding: 5px 0.5rem;
    position: absolute;
    z-index: 1;
    // bottom: 125%;
    left: 50%;
    // margin-left: -60px;
    opacity: 0;
    transition: opacity 0.3s;
  }

  
  @media only screen and (min-width: 768px) {
    &:hover .tooltip-text {
      visibility: visible;
      opacity: 1;
    }
  }

  @media only screen and (min-width: 992px) {
    font-size: 14px;
  }
`;

const ArticleStyle = styled.div`
  @import url("https://fonts.googleapis.com/css2?family=DM+Sans:wght@500&family=Kanit&family=Press+Start+2P&display=swap");
  p .card-title .cart-text {
    font-family: "DM Sans", sans-serif;
  }
  .card-content {
    overflow: hidden;
    display: -webkit-box;
    -webkit-line-clamp: 2;
    -webkit-box-orient: vertical;
    
  }
  .image {
    width: 110px;
    min-width:110px;
    height: 73.3px;
    border-radius: 10px;
    overflow: hidden;
    margin-right: 10px;
  }
  .image > img {
    width: 100%;
    height: 100%;
    object-fit: cover;
  }

  .card-title {
    font-size: 12px;
    text-decoration: none;
    overflow: hidden;
    display: -webkit-box;
    -webkit-line-clamp: 2;
    -webkit-box-orient: vertical;
  }
  .card-text {
    font-size: 9px;
    margin-top: -5px;
  }
  .content {
    font-size: 10px;
    text-justify: inter-word;
  }
  .button-action {
    margin-top: -9px;
  }

  .btn-style {
    height: fit-content;
    background-color: transparent;
    padding: 0;
  }

  /* Extra small devices (phones, 600px and down) */
  @media only screen and (max-width: 600px) {
  }

  /* Small devices (portrait tablets and large phones, 600px and up) */
  @media only screen and (min-width: 768px) {
    .button-action {
      margin-top: 0;
    }
    .card-title {
      font-size: 13px;
      
    }
    .card-text {
      font-size: 9px;
      margin-top: 0;
    }
    .image {
      width: 130px;
    min-width: 130px;
      height: 100.3px;
    }

    .content {
      line-height: 12px;
    }
  }

  /* Large devices (laptops/desktops, 992px and up) */
  @media only screen and (min-width: 992px) {
    .card-title {
      font-size: 20px;
    }
    .card-text {
      font-size: 14px;
    }
    .content {
      font-size: 16px;
      line-height: 18px;
    }
    .image {
      width: 160px;
      min-width: 160px;
      height: 113.3px;
      overflow: hidden;
      margin-right: 20px;
    }
    .card-action {
      display: flex;
      justify-content: space-between;
      margin-top: 6px;
    }
  }

`;

export function CardUserPosts(props) {
  const { article, deleteArticle, comment, type, restoreArticle, setDeleteBeforeDate } = props;
  function isImage(url) {
    return /(.jpg|.jpeg|.png|.webp|.avif|.gif|.svg|)$/.test(url);
  }
  const date = new Date(article?.updatedAt);
  const dateComment = new Date(comment?.updatedAt);

  const parseLines = (value) => {
    return value.replace("<br/>", ' ');
  };

  useEffect(() => {
    if (setDeleteBeforeDate && type !== 'comments') {
      setDeleteBeforeDate(moment(article?.deletedAt).add(30, 'days').format('MMM, Do YYYY'))
    }
  }, [setDeleteBeforeDate, article?.deletedAt, type])

  return (
    <ArticleStyle className="d-flex align-items-center border-none mb-3">
      <a href={type !== "deleted" ? `/articles/${article?.id}` : '#'} className="image">
        {type !== "comments" ? (
          // <img src={!isImage(article?.image) || article?.image === '' ? blankImg : article?.image} className="me-3" alt={article?.imageCaption} width="160px"  height="113px"/>
          <ImageComponent src={isImage(article?.image) && article?.image} alt={article?.imageCaption} />
        ) : (
          <img src={!isImage(comment?.article?.image) && !article?.image ? blankImg : comment?.article?.image} className="me-3" alt={comment?.article?.imageCaption} width="160px"  height="113px" />
        )}
      </a>
      <div className="card-body">
        <div className="card-content">
          <h3 className="card-title ">
            <span>
              {type === "comments" && comment.comment}
              {type !== "comments" && article?.title ? (
                <Link to={type !== "deleted" ? `/articles/${article?.slug}` : '#'} className="card-title">
                  {article?.title}
                </Link>
              ) : (
                ""
              )}
            </span>
          </h3>

          <div className="content d-none d-md-block ">
            {type === "comments" && "Commented on " + comment.article?.title + " In response to a comment by " + comment?.replyToUser?.traveler?.name}
            {/* {article?.content ? parseLines(article?.content) : ""} */}
            {type !== "deleted" && article?.content ? <div dangerouslySetInnerHTML={{__html: article?.content }} /> : ''}
          </div>
        </div>

        <div className="card-action">
          <h6 className="card-text pt-2">
            {type === "published" ? "Publised " : "Last edited "}
            {type !== "comments"
              ? date.getTime() / 1000 > 604800
                ? "on " + moment(article?.updatedAt).fromNow() + " - "
                : "about " + moment(article?.updatedAt).format("MMM D, YYYY") + " - "
              : dateComment.getTime() / 1000 > 604800
              ? "on " + moment(comment?.updatedAt).fromNow()
              : "about " + moment(comment?.updatedAt).format("MMM D, YYYY")}

            {article?.readingTime?.text ? article?.readingTime.text : ""}
          </h6>
          <div className="d-flex justify-content-end button-action">
            {type !== "deleted" && (
              <>
                <a href={`/post/${article?.id}?mode=edit`} className="me-3">
                  <EditButton className="fa-solid fa-pen-to-square"></EditButton>
                </a>
                <button type="button" onClick={() => deleteArticle(article?.id)} className="me-3 border-0 btn-style">
                  <DeleteButton className="fa-solid fa-trash "></DeleteButton>
                </button>
              </>
            )}
            {type === "published" && (
              <a href={`/statistic?id=${article?.id}`}>
                <ChartButton className="fa-solid fa-chart-column"></ChartButton>
              </a>
            )}
            {type === "deleted" && (
              <RestoreButton onClick={() => {
                if (restoreArticle !== undefined) restoreArticle(article?.id)
              }}>
                <i className="fa-regular fa-window-restore"></i>
                <div className="tooltip-text">Restore</div>
              </RestoreButton>
            )}
          </div>
        </div>
      </div>
    </ArticleStyle>
  );
}
