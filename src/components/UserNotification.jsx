import defaultImageUser from "../assets/images/defaultUser.png";
import moment from "moment";
import blankImg from "../assets/images/404.jpg";

export function UserNotification(props) {
  //   const { article } = props;
  function isImage(url) {
    return /\.(jpg|jpeg|png|webp|avif|gif|svg)$/.test(url);
  }
  return (
    <a className="dropdown-item" onClick={() => props.readNotif(props.id, props.idArticle)} style={{ cursor: "pointer" }}>
      <div className="row p-3 d-flex" style={{ backgroundColor: `${props.read === false && "#eeeeee"}`, borderRadius: "10px" }}>
        <div className="col-md-2">
          <img src={props.imageUser !== undefined ? props.imageUser : defaultImageUser} alt={props.title ?? "article"} style={{ width: "90px", height: "90px", borderRadius: "50%" }} />
        </div>
        <div className="col-md-7">
          <h6 className="lh-base">
            <span className="fw-light">{props.activity}</span> <br />
            {props.content}
            <br />
            <small>{moment(props.time).fromNow()}</small>
          </h6>
        </div>
        <div className="col-md-2">
          <img src={!isImage(props.imageArticlee) ? blankImg : props.imageArticle} style={{ width: "110px", height: "80px" }} alt="..." />
        </div>
        <div className="col-md-1 ms-auto">
          <a style={{ fontSize: "1.2em", paddingLeft: "20px" }} onClick={() => props.deleteNotif(props.id)}>
            &#10005;
          </a>
        </div>
      </div>
    </a>
  );
}
