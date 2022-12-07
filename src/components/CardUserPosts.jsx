import blankImg from "../assets/images/blank-img.png";

export function CardUserPosts(props) {
  // const { article } = props;
  return (
    <div
      className="card border-none mb-3"
      style={{ maxWidth: "750px", boxShadow: "none" }}
    >
      <div className="row g-0">
        <div className="col-md-4 mt-3" >
          <a href="#">
            <img
            src={props.image ?? "https://source.unsplash.com/546x280"}
              className="img-fluid rounded"
              alt={props.imageCaption}

            />
          </a>
        </div>
        <div className="col-md-8">
          <div className="card-body">
            <h5 className="card-title">
              
              {props.title ?? "Taste the World in One City: Cleveland"} <br />
              
            </h5>
            <p className="text-wrap">Lorem ipsum dolor sit amet, consectetur adipiscing elit. Faucibus lobortis Metus at in fames vitae posuere ut vel vulputate....</p>
            <div className="d-flex justify-content-between">
            <p className="card-text">
            {props.Activity ?? "Last edited about 18 days ago . "}{props.timeRead ?? "-"}
            </p>
            <div>
              <a><i class="fa-solid fa-pen-to-square pe-3"></i></a>
              <a><i class="fa-solid fa-trash pe-3"></i></a>
              <a><i class="fa-solid fa-chart-column"></i></a>
            </div>
            </div>
            
          </div>
        </div>
      </div>
    </div>
  );
}
