import "./style.css";
import { Rating } from "./Rating";
import { Wishlist } from "./Wishlist";

export function CardHotel(props) {
  return (
    <div class="card-hotel">
      <div class="row ">
        <div class="col">
          <div class="card">
          
            <div class="inner">
              <img src="https://source.unsplash.com/random/400x300?hotel" class="card-img" alt="" />
            </div>
              <Wishlist />

            <div class="card-body">
              <Rating />
              <h5 class="card-title">Eastern Discovery</h5>
              <p class="card-text">New York City</p>
              <hr />
              <h6>
                <span class="badge border border-danger text-danger">5/5</span> Excellent{" "}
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
