import "./style.css";
import { Label } from "../label/Label";
import { RatingCircle } from "../rating-circle/RatingCircle";

export function CardArticle(props) {
  return (
    <div class="card-article">
      <div class="row ">
        <div class="col">
          <div class="card">
            <div class="inner">
              <img src="https://source.unsplash.com/400x300?traveler" class="card-img-top" alt="" />
            </div>
            <div class="card-body">
              <div><RatingCircle /></div>
              <h5 class="card-title">Meet the Steve Jobs of the Travel Industry</h5>
              <p class="card-text">Some quick example text to build on the card title and make up the bulk of the card's content.</p>
              <Label label={"label-link-green"} circle={"circle-green"} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
