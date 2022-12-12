import blankImg from "../assets/images/blank-img.png";

export function CardArticleHorizontal(props) {
  const { article } = props;
  return (
    <div
      className="card border-none mb-3"
      style={{ maxWidth: "650px", boxShadow: "none" }}
    >
      <div className="row g-0">
        <div className="col-md-4 mt-3" >
          <a href="#">
            <img
            src="https://source.unsplash.com/400x300?galaxy"
            // {article.image ?? blankImg}
              className="img-fluid rounded"
              alt={article.imageCaption}

            />
          </a>
        </div>
        <div className="col-md-8">
          <div className="card-body">
            <h5 className="card-title">
              
              {article.title} 
              <span className="fw-light">{article.readTime ?? " 0 min read"}</span>
            </h5>
            <p className="card-text">
            {article.content.substring(0,100)}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
