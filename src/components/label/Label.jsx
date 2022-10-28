import "./style.css";

export function Label(props) {
  const bgLabel = "position-relative ps-4 pt-1 pb-1 label-link " + props.label;
  const bgCircle = "position-absolute top-50 start-1 translate-middle p-1 pt-1 border rounded-circle circle " + props.circle;

  return (
    <div class="label ps-3 mb-2">
      <a href="" class={bgLabel}>
        <span class={bgCircle}></span>
        Profile
      </a>
      {/* <button type="button" class="btn btn-primary position-relative ps-4 btn-label">
        <span class="position-absolute top-50 start-1 translate-middle p-1 bg-danger border rounded-circle label">
        </span>
          Profile
      </button> */}
    </div>
  );
}
