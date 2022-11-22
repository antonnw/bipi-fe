import "./style.css";
import { Wishlist } from "../card-hotel/Wishlist";

export function CardInspiring(props) {
  return (
    <div className="card-inspiring">
      <div className="row ">
        <div className="col">
          <div className="card none-shadow">
            <div className="inner">
              <img
                src="https://source.unsplash.com/random/400x300?architecture"
                className="card-img"
                alt=""
              />
            </div>
            <Wishlist />
            <div className="city-name">
              <p>Seoul Tower</p>
            </div>
            <div className="card-body">
              <h5 className="card-title text-center">466 people love this</h5>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
