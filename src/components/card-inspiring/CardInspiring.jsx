import "./style.css";
import { Wishlist } from "../card-hotel/Wishlist";

export function CardInspiring(props) {
  return (
    <div class="card-inspiring">
      <div class="row ">
        <div class="col">
          <div class="card none-shadow">
            <div class="inner">
              <img src="https://source.unsplash.com/random/400x300?architecture" class="card-img" alt="" />
            </div>
            <Wishlist />
            <div class="city-name">
            <p>Seoul Tower</p>
            </div>
            <div class="card-body">
              <h5 class="card-title text-center">466 people love this</h5>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
