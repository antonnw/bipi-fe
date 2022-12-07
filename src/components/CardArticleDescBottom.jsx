import styled from "styled-components";

const StyledInner = styled.div`
  overflow: hidden;
  border-radius: 5%;
  position: relative;

  > img {
    transition: all 1s ease;
  }

  > .top-label {
    background-color: orange;
    color: white;
    padding: 2px;
    position: absolute;
    top: 10px;
    left: 10px;
  }
`;

export function CardArticleDescBottom(props) {
  const { article } = props;
  return (
    <div className="row ">
      <div className="col">
        <div className="card">
          <StyledInner>
            <img
              src="https://source.unsplash.com/400x300?article"
              className="card-img-top"
              alt={props.title ?? "article"}
            />
            <div className="top-label rounded py-1 px-3">{"props.label"}</div>
          </StyledInner>
          <div className="card-body">
            <p className="card-text">
              {article.author} -{" "}
              <span className="fw-light">{article.readTime}</span>
            </p>
            <h5 className="card-title">{article.title}</h5>
          </div>
        </div>
      </div>
    </div>
  );
}
