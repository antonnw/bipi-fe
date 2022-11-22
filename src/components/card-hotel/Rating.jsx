import "./style.css";

export function Rating(props) {
  return (
    <div className="rating pb-3">
      <div className="d-flex justify-content-between align-items-center">
        <div className="ratings">
          <i className="fa fa-star rating-color"></i>
          <i className="fa fa-star rating-color"></i>
          <i className="fa fa-star rating-color"></i>
          <i className="fa fa-star rating-color"></i>
          <i className="fa fa-star rating-color"></i>
        </div>
      </div>
    </div>
  );
}
