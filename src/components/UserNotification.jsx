export function UserNotification(props) {
  //   const { article } = props;
  return (
    <div className="row mb-3">
      <div className="col-2">
        <img src="https://source.unsplash.com/400x300?article" 
        alt={props.title ?? "article"} 
        style={{ width: "90px", height: "90px", borderRadius: "50%" }} />
      </div>
      <div className="col">
        <h6 className="lh-base">
          <b>{props.author} - </b>
          <span className="fw-light">{props.activity}</span> <br />
          {props.content}
          <br />
          <small>{props.time}</small>
        </h6>
      </div>
    </div>
  );
}
