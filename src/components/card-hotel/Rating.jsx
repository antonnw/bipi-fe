import "./style.css";

export function Rating(props) {
  return (
    <div class="rating pb-3">
        <div class="d-flex justify-content-between align-items-center">
            <div class="ratings">
                <i class="fa fa-star rating-color"></i>
                <i class="fa fa-star rating-color"></i>
                <i class="fa fa-star rating-color"></i>
                <i class="fa fa-star rating-color"></i>
                <i class="fa fa-star rating-color"></i>
            </div>
        </div>
    </div>
  );
}
