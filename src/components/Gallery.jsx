import { useState, useEffect } from "react";
import * as articlesData from "../data/articles";
import { useParams } from "react-router-dom";

export function Gallery(props) {
  const params = useParams();
  const [article, setArticle] = useState([]);
  useEffect(() => {
    const getArticles = async () => {
      const queryParam = "/" + params.id;
      const res = await articlesData.getArticles(queryParam);

      if (res.code !== 200) {
        return
      }
      setArticle(() => res.data);
    };
    getArticles();
  }, [params]);
  const galleries = [];
  const galleriesLength = article.articleGallery?.length;
  for (var i = 0; i < galleriesLength; i++) {
    galleries.push(article.articleGallery?.[i]);
  }
  return (
    <div id="carouselExampleCaptions" className="carousel slide" data-bs-ride="false">
      <div className="carousel-inner">
        <div className="carousel-item active">
          <img src={galleries?.[0]?.image} className="d-block w-100" alt={galleries?.[0]?.imageCaption} style={{ borderRadius: "10px" }} />
          <div className="carousel-caption d-none d-md-block">
            <h5>{galleries?.[0]?.imageCaption}</h5>
          </div>
        </div>
        {galleries.length
          ? galleries.slice(1, galleries.length).map((gallery, index) => (
              <div className="carousel-item" key={index}>
                <img src={gallery.image} className="d-block w-100" alt={gallery.imageCaption} style={{ borderRadius: "10px" }} />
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
