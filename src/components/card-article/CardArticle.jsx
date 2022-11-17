import "./style.css";
import { Label } from "../label/Label";
import { RatingCircle } from "../rating-circle/RatingCircle";

export function CardArticle(props) {
  return (
    <div className="card-article">
      <div className="row ">
        <div className="col">
          <div className="card">
            <div className="inner">
              <img
                src="https://source.unsplash.com/400x300?traveler"
                className="card-img-top"
                alt=""
              />
            </div>
            <div className="card-body">
              <div>
                <RatingCircle />
              </div>
              <h5 className="card-title">
                Meet the Steve Jobs of the Travel Industry
              </h5>
              <p className="card-text">
                Some quick example text to build on the card title and make up
                the bulk of the card's content.
              </p>
              <Label label={"label-link-green"} circle={"circle-green"} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
