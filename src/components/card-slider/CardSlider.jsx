import "./style.css";
import { Label } from "../label/Label";

export function CardSlider(props) {
  return (
    <div className="card-slider">
      <div className="row ">
        <div className="col">
          <div className="card">
            <div className="card-body">
              <Label circle={"circle-green"} />
              <h5 className="card-title">
                Meet the Steve Jobs of the Travel Industry
              </h5>
            </div>
            <div className="inner">
              <img
                src="https://source.unsplash.com/400x300?garden"
                className="card-img-top"
                alt=""
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
