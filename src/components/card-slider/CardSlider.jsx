import "./style.css";
import { Label } from "../label/Label";

export function CardSlider(props) {
  return (
    <div class="card-slider">
      <div class="row ">
        <div class="col">
          <div class="card">
            <div class="card-body">
              <Label circle={"circle-green"} />
              <h5 class="card-title">Meet the Steve Jobs of the Travel Industry</h5>
            </div>
            <div class="inner">
              <img src="https://source.unsplash.com/400x300?garden" class="card-img-top" alt="" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
