
import blankImg from "../assets/images/404.svg";
import moment from "moment";
import { Link } from "react-router-dom";
import styled from "styled-components";
import defaultImageUser from "../assets/images/defaultUser.svg";

const CardText = styled.div`
  @import url("https://fonts.googleapis.com/css2?family=DM+Sans:wght@500&family=Kanit&family=Press+Start+2P&display=swap");
  font-family: "DM Sans", sans-serif;
  display: flex;
  align-items: center;
  h6 {
    font-size: 1.2rem;
    margin-top: 5px;
  }
  p {
    font-size: 0.9rem;
  }
  i {
    font-size: 0.9rem;
  }
  img {
    width: 70px;
    height: 70px;
    margin-left: -5px;
  }

`;
const Accordion = styled.div`
  @import url("https://fonts.googleapis.com/css2?family=DM+Sans:wght@500&family=Kanit&family=Press+Start+2P&display=swap");
  font-family: "DM Sans", sans-serif;
  display: flex;
  align-items: center;
  h6 {
    font-size: 1.2rem;
    margin-top: 5px;
  }
  p {
    font-size: 0.9rem;
  }
  i {
    font-size: 0.9rem;
  }
  img {
    width: 70px;
    height: 70px;
    margin-left: -5px;
  }

`;

const Card = styled.div`
  @import url("https://fonts.googleapis.com/css2?family=DM+Sans:wght@500&family=Kanit&family=Press+Start+2P&display=swap");
  font-family: "DM Sans", sans-serif;
  display: flex;
  margin-bottom:10px;
  .card-text {
    overflow: hidden;
    display: -webkit-box;
    -webkit-line-clamp: 3;
    -webkit-box-orient: vertical;
  }
  .time {
    font-weight: 400;
    font-size: 14px;
    line-height: 24px;
    color: #393939;
    margin-bottom: 0;
    margin-top:-5px;

  }
  .card-title {
    font-weight: 700;
    font-size: 1rem;
    line-height: 21px;
    margin-bottom: 2px;
    text-decoration: none;
    overflow: hidden;
    display: -webkit-box;
    -webkit-line-clamp: 2;
    -webkit-box-orient: vertical;
  }
  .reading-time {
    font-weight: 400;
    font-size: 12px;
    line-height: 24px;
    color: rgba(57, 57, 57, 0.6);
  }
  .image {
    width: 65px;
    min-width: 65px;
    height: 55.3px;
    overflow: hidden;
    border-radius: 8px;
    margin-right: 10px;
  }
  .image > img {
    height: 100%;
    width: 100%;
    object-fit: cover;
  }

  /* Small devices (portrait tablets and large phones, 600px and up) */
  @media only screen and (min-width: 768px) {
    .time {
      font-size: 14px;
    }
    .card-title {
      font-size: 14px;
    }
    .reading-time {
      font-size: 12px;
    }
  }

  /* Large devices (laptops/desktops, 992px and up) */
  @media only screen and (min-width: 992px) {
    .time {
      font-size: 14px;
    }
    .card-title {
      font-size: 16px;
    }
    .reading-time {
      font-size: 12px;
    }
  }
`;
export const Contributor = ({ contributor, article }) => {
  function isImage(url) {
    return /(.jpg|.jpeg|.png|.webp|.avif|.gif|.svg|_)$/.test(url);
  }

  return (
    <div className="accordion-item ">
      <h2 className="accordion-header " id="headingOne">
        <button className="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target={`#${contributor.username}`} aria-expanded="false" aria-controls={contributor.username} style={{ borderRadius: "10px" }}>
          <CardText key={contributor.id} className="d-flex gap-3 ">
            <img src={isImage(contributor?.traveler?.image) ? contributor?.traveler?.image : defaultImageUser} className="rounded-circle" alt={"item.name"} width="75px" height="75px" />
            <div>
              <Link onClick={() => (window.location.href = `/user-articles/${contributor.username}`)} className="text-decoration-none">
                <h6 className="fw-bolder">{contributor.traveler?.name ?? "no name"}</h6>
              </Link>
              <div className="d-flex text">
                <div className="d-flex gap-1 me-2">
                  <i className="fa-regular fa-file"></i>
                  <p> {contributor._count?.articles} Post</p>
                </div>
                <div className="d-flex gap-1">
                  <i className="fa-regular fa-thumbs-up"></i>
                  <p> {contributor.articleLikes}</p>
                </div>
              </div>
            </div>
          </CardText>
        </button>
      </h2>
      <Accordion id={contributor.username} className="accordion-collapse collapse " aria-labelledby="headingOne" data-bs-parent="#accordionExample">
        <div className="accordion-body">
          <p >{contributor.traveler?.bio ?? "no bio"}</p>
          <h5>Popular Article</h5>
          {article.length
            ? article.map((article, index) => (
                <Card key={index}>
                  <div className="image mt-1 d-md-none d-lg-block">
                    <img src={!isImage(article.image) ? blankImg : article.image} alt={article.imageCaption} width="70px" height="60px" />
                  </div>
                  <div className="card-text">
                    
                    <p className="card-title">
                      <Link onClick={() => (window.location.href = `/articles/${article.slug}`)} className="card-title">
                        {article.title}
                      </Link>
                    </p>
                    <p className="time">
                    {moment(article.updatedAt).format("MMM D, YYYY")} - <span className="reading-time">{article.readingTime?.text}</span>
                    </p>
                  </div>
                </Card>
              ))
            : ""}
        </div>
      </Accordion>
    </div>
  );
};
