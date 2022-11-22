export function CardArticleHorizontal(props) {
  return (
    <div
      className="card border-none mb-3"
      style={{ maxWidth: "700px", boxShadow: "none" }}
    >
      <div className="row g-0">
        <div className="col-md-4">
          <a href="#">
            <img
              src="https://source.unsplash.com/400x300?culinary"
              className="img-fluid rounded"
              alt={"props.title"}
            />
          </a>
        </div>
        <div className="col-md-8">
          <div className="card-body">
            <h5 className="card-title">
              {"props.title"} -{" "}
              <span className="fw-light">{"props.createdAt"}</span>
            </h5>
            <p className="card-text">
              Lorem ipsum dolor sit amet consectetur adipisicing elit. Sequi
              repellendus dolores accusamus nisi sit architecto!
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
