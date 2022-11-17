import "./style.css";

export function RatingCircle(props) {
  return (
    <div className="rating pb-3">
      <div className="d-flex justify-content-between align-items-center fa-sm">
        <div className="ratings">
          <i className="fa-solid fa-circle pe-1"></i>
          <i className="fa-solid fa-circle pe-1"></i>
          <i className="fa-solid fa-circle pe-1"></i>
          <i className="fa-solid fa-circle pe-1"></i>
          <i className="fa-regular fa-circle pe-1"></i>
          <span> 25.686</span>
        </div>
      </div>
    </div>
  );
}
