import "./style.css";

export function CardPoster(props) {
  return (
    <div className="card-poster">
      <div className="row justify-between-center">
        <div className="col">
          <div className="zoom-in">
            <img
              src="https://source.unsplash.com/546x280?discount"
              className="card-img-top"
              alt=""
            />
          </div>
        </div>
      </div>
    </div>
  );
}
