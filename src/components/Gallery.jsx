import { useState, useEffect } from "react";
import * as articlesData from "../data/articles";
import { useParams } from "react-router-dom";

export function Gallery(props) {
  const params = useParams();
  const { gallery } = props;
  const [article, setArticle] = useState([]);
  useEffect(async () => {
    const queryParam = "/" + params.id;
    const res = await articlesData.getArticles(queryParam);

    if (res.code !== 200) {
    }
    setArticle(() => res.data);

    // console.log({ res });
  }, [params]);
  const galleries = [];
  const galleriesLength = article.articleGallery?.length;
  for (var i = 0; i < galleriesLength; i++) {
    galleries.push(article.articleGallery?.[i]);
  }
  return (
    <div id="carouselExampleCaptions" className="carousel slide" data-bs-ride="false">
      <div className="carousel-indicators">
        <button type="button" data-bs-target="#carouselExampleCaptions" data-bs-slide-to="0" className="active" aria-current="true" aria-label="1"></button>
        <button typex="button" data-bs-target="#carouselExampleCaptions" data-bs-slide-to="1" aria-label="2"></button>
      </div>
      <div className="carousel-inner">
        <div className="carousel-item active">
          <img src={galleries?.[0]?.image} className="d-block w-100" alt="..." />
          <div className="carousel-caption d-none d-md-block">
            <h5>{galleries?.[0]?.imageCaption}</h5>
          </div>
        </div>
        {galleries.length
          ? galleries.slice(1, 6).map((gallery, index) => (
              <div className="carousel-item">
                <img src={gallery.image} className="d-block w-100" alt="..." />
                <div className="carousel-caption d-none d-md-block">
                  <h5>{gallery.imageCaption}</h5>
                </div>
              </div>
            ))
          : ""}
      </div>
      <button className="carousel-control-prev" type="button" data-bs-target="#carouselExampleCaptions" data-bs-slide="prev">
        <span className="carousel-control-prev-icon" aria-hidden="true"></span>
        <span className="visually-hidden">Previous</span>
      </button>
      <button className="carousel-control-next" type="button" data-bs-target="#carouselExampleCaptions" data-bs-slide="next">
        <span className="carousel-control-next-icon" aria-hidden="true"></span>
        <span className="visually-hidden">Next</span>
      </button>
    </div>
  );
}
