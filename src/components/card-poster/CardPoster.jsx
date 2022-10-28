import "./style.css";

export function CardPoster(props) {
  return (
    <div class="card-poster">
      <div class="row justify-between-center">
        <div class="col">
          <div class="zoom-in">
            <img src="https://source.unsplash.com/546x280?discount" class="card-img-top" alt="" />
          </div>
        </div>
      </div>
    </div>
  );
}
