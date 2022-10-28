import "./style.css";

export function CardInterest(props) {
  return (
    <div class="card-interest">
      <div class="interest justify-content-center">
        <div class="row inner">
          <img class="img-fluid" src="https://source.unsplash.com/100x150?traveler" alt="" />
        </div>
        <div class="row m-1 mt-3">
          <button type="button" class="btn btn-outline-secondary ">
            {props.title}
          </button>
        </div>
      </div>
    </div>
  );
}
