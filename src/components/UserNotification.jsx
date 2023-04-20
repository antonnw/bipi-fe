import defaultImageUser from "../assets/images/defaultUser.svg";
import moment from "moment";
import blankImg from "../assets/images/404.svg";
import styled from "styled-components";

const NotifStyled = styled.a`
  @import url("https://fonts.googleapis.com/css2?family=DM+Sans:wght@500&family=Kanit&family=Press+Start+2P&display=swap");
  font-family: "DM Sans", sans-serif;

  .card-title {
    font-size: 13px;
  }
  .card-text {
    font-size: 12px;
  }
  .profile > img {
    width: 40px;
    height: 40px;
    border-radius: 50%;
    margin-right: 15px;
  }
  .img-article > img {
    height: 100%;
    width: 100%;
    object-fit: cover;
  }
  .img-article {
    width: 60px;
    height: 50px;
    border-radius: 10px;
    overflow: hidden;
  }
  .close {
    font-size: 12px;
    text-decoration: none;
    color: black;
    margin-left: 10px;
  }
  h6{
    font-size:1rem;
  }

  /* Small devices (portrait tablets and large phones, 600px and up) */
  @media only screen and (min-width: 768px) {
    .card-title {
      font-size: 12px;
    }
    .card-text {
      font-size: 12px;
    }
    .profile > img {
      width: 60px;
      height: 60px;
      border-radius: 50%;
    }
    .img-article > img {
      height: 100%;
      width: 100%;
      object-fit: cover;
    }
    .img-article {
      width: 100px;
      min-width: 100px;
      height: 70px;
      border-radius: 10px;
      overflow: hidden;
    }
    .close {
      font-size: 14px;
    }
  }

  /* Large devices (laptops/desktops, 992px and up) */
  @media only screen and (min-width: 992px) {
    .card-title {
      font-size: 16px;
    }
    .card-text {
      font-size: 14px;
    }
    .profile > img {
      width: 80px;
      height: 80px;
      border-radius: 50%;
    }
    .img-article > img {
      height: 100%;
      width: 100%;
      object-fit: cover;
    }
    .img-article {
      width: 120px;
      height: 80px;
      border-radius: 10px;
      overflow: hidden;
    }
    .close {
      font-size: 16px;
    }
  }

  /* Extra large devices (large laptops and desktops, 1200px and up) */
  @media only screen and (min-width: 1200px) {
  }
`;

export function UserNotification(props) {
  //   const { article } = props;
  function isImage(url) {
    return /(.jpg|.jpeg|.png|.webp|.avif|.gif|.svg|_)$/.test(url);
  }
  console.log(props);
  return (
    <NotifStyled className="dropdown-item pb-2" onClick={() => props.readNotif(props.id, props.idArticle)} style={{ cursor: "pointer" }}>
      <div className="justify-content-between p-3 d-flex" style={{ backgroundColor: `${props.read === false && "#eeeeee"}`, borderRadius: "10px" }}>
        <div className="profile">
          <img src={props.imageUser ? props.imageUser : defaultImageUser} alt={props.title ?? "article"} />
        </div>
        <div className="text-right">
          <span className="card-text text-wrap">
            <h6 className="fw-bold">{props.userFrom}</h6> {props.activity}
          </span>
          <p className="card-title">{props.content}</p>
          <p className="card-text">{moment(props.time).fromNow()}</p>
        </div>
        <div className="ms-auto d-flex">
          <div className="img-article ms-auto">
            <img src={!isImage(props.imageArticle) ? blankImg : props.imageArticle} alt="..." />
          </div>
          <div className="ms-auto ">
            <a className="close" onClick={() => props.deleteNotif(props.id)}>
              &#10005;
            </a>
          </div>
        </div>
      </div>
    </NotifStyled>
  );
}
