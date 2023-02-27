import defaultImageUser from "../assets/images/defaultUser.png";
import moment from "moment";
import styled from "styled-components";
import blankImg from "../assets/images/404.jpg";

const Content = styled.p`
  font-size: 12px;
  
`;

export function PopNotification(props) {
  //   const { article } = props;
  function isImage(url) {
    return /\.(jpg|jpeg|png|webp|avif|gif|svg)$/.test(url);
  }
  return (
    <div className="row pt-2 pe-4 align-items-center d-flex" type="button" style={{ backgroundColor: `${props.read === false && "#eeeeee"}`, borderRadius: "10px", overflow: "hidden",cursor: "pointer" }} onClick={() => props.readNotif(props.id, props.idArticle)}>
      <div className="col-2">
        <img src={props.imageUser !== undefined? props.imageUser : defaultImageUser} alt={props.title ?? "article"} style={{ width: "40px", height: "40px", borderRadius: "50%" }} />
      </div>
      <div className="col-8">
        <Content className="lh-base">
          <span className="fw-normal">{props.activity}</span> <br />
          <span className="fw-bold"> {props.content.substring(0, 100)}</span>
          <br />
          <small>{moment(props.time).fromNow()}</small>
        </Content>
      </div>
      <div class="col-2">
    <img src={!isImage(props.imageArticlee) ? blankImg : props.imageArticle} alt={props.imageArticle.imageCaption} style={{ width:"60px", height: "50px" }}  />
  </div>
    </div>
  );
}
