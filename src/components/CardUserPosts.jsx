import blankImg from "../assets/images/blank-img.png";
import styled from "styled-components";
import { Link } from "react-router-dom";

const DeleteButton = styled.i`
  cursor: pointer;
  &:hover {
    color: #de493c;
  }
`;
const ChartButton = styled.i`
  cursor: pointer;
  color: black;

  &:hover {
    color: #4b6cc9;
  }
`;
const EditButton = styled.i`
  cursor: pointer;
  color: black;

  &:hover {
    color: #c4701b;
  }
`;

export function CardUserPosts(props) {
  const { article, deleteArticle } = props;
  console.log(article);

  return (
    <div className="card border-none mb-3" style={{ maxWidth: "750px", boxShadow: "none" }}>
      <div className="row g-0">
        <div className="col-md-4 mt-3">
          <a href="#">
            <img src={article.image} className="img-fluid rounded pe-3" alt={article.imageCaption} />
          </a>
        </div>
        <div className="col-md-8">
          <div className="card-body">
            <h5 className="card-title">
              {article.type !== "comments" && article.comment}
              {article.title ? <Link onClick={() => (window.location.href = `/articles/${article.id}`)}>{article.title} </Link> : ""} <br />
            </h5>
            <p className="text-wrap">
              {article.type !== "comments" && "Commented on " + article.article?.title + " In response to a comment by " + article.replyToUser?.traveler?.name}
              {article.content ? article.content.substring(0, 100) + "..." : ""}
            </p>
            <div className="d-flex justify-content-between">
              <p className="card-text">
                {article.Activity ?? "Last edited about 18 days ago . "}
                {article.readingTime?.text ? article.readingTime.text : "-"}
              </p>
              <div>
                <a href={`/post/${article.id}?mode=edit`}>
                  <EditButton className="fa-solid fa-pen-to-square pe-3"></EditButton>
                </a>
                <a onClick={() => deleteArticle(article.id)}>
                  <DeleteButton className="fa-solid fa-trash pe-3"></DeleteButton>
                </a>
                {props.type === "published" && (
                  <a href={`/statistic?id=${article.id}`}>
                    <ChartButton className="fa-solid fa-chart-column"></ChartButton>
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
