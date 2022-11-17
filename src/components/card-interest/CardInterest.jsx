import "./style.css";

export function CardInterest(props) {
  return (
    <div className="card-interest">
      <div className="interest justify-content-center">
        <div className="row inner">
          <img
            className="img-fluid"
            src="https://source.unsplash.com/100x150?traveler"
            alt=""
          />
        </div>
        <div className="row m-1 mt-3">
          <button type="button" className="btn btn-outline-secondary ">
            {props.title}
          </button>
        </div>
      </div>
    </div>
  );
}
