import "./style.css";
import { Rating } from "./Rating";
import { Wishlist } from "./Wishlist";

export function CardHotel(props) {
  return (
    <div className="card-hotel">
      <div className="row ">
        <div className="col">
          <div className="card">
            <div className="inner">
              <img
                src="https://source.unsplash.com/random/400x300?hotel"
                className="card-img"
                alt=""
              />
            </div>
            <Wishlist />

            <div className="card-body">
              <Rating />
              <h5 className="card-title">Eastern Discovery</h5>
              <p className="card-text">New York City</p>
              <hr />
              <h6>
                <span className="badge border border-danger text-danger">
                  5/5
                </span>{" "}
                Excellent{" "}
                <span>
                  <small>(3 Review)</small>
                </span>
              </h6>
              <p>
                From: <span>$400</span> / night
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
