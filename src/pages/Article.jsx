/* eslint-disable jsx-a11y/anchor-is-valid */
import { Comments, Like, Save, Gallery, TitleArticle, CardArticleDescBottom } from "../components";
import { useState, useEffect } from "react";
import * as articlesData from "../data/articles";
import { json, useParams, Link } from "react-router-dom";
import blankImg from "../assets/images/404.jpg";
import styled from "styled-components";

const Banner = styled.div`
@import url("https://fonts.googleapis.com/css2?family=DM+Sans:wght@500&family=Kanit&family=Press+Start+2P&display=swap");
  height:550px;
  width:100%;
  overflow:hidden;

  >img{
    width:100%;
    height: 100%;
    position:center;
    object-fit: cover;
  }

  /* Small devices (portrait tablets and large phones, 600px and up) */
  @media only screen and (min-width: 768px) {
    p.card-text {
      font-size: 15px;
    }
    p.card-content {
      font-size: 13px;
    }
    .card-time {
      font-size: 11px;
    }
    .card-title {
      font-size: 19px;
    }
  }

  /* Large devices (laptops/desktops, 992px and up) */
  @media only screen and (min-width: 992px) {
    p.card-text {
      font-size: 18px;
    }
    .reading-time {
      font-size: 13px;
    }
    .card-title {
      font-size: 20px;
    }
  }

  /* Extra large devices (large laptops and desktops, 1200px and up) */
  @media only screen and (min-width: 1200px) {
    
    p.card-content {
      font-size: 16px;
    }
    p.card-text {
      font-size: 19px;
    }
  }
`;

export function Article() {
  const params = useParams();
  const [articles, setArticles] = useState([]);
  const [article, setArticle] = useState([]);
  const [mainArticles, setMainArticles] = useState([]);
  useEffect(async () => {
    const queryParam = "?limit=6";

    const res = await articlesData.getArticles(queryParam);

    if (res.code !== 200) {
    }
    setArticles(() => res.data);

    // console.log({ res });
  }, []);
  useEffect(async () => {
    const queryParam = "/" + params.id;
    const res = await articlesData.getArticles(queryParam);

    if (res.code !== 200) {
    }
    setArticle(res.data);

    console.log({ res });

    const queryParam2 = "/" + res.data.mainArticle?.id;
    const res2 = await articlesData.getArticles(queryParam2);

    if (res2.code !== 200) {
    }
    setMainArticles(() => res2.data);

    // console.log(res2.data)
  }, [params]);

  const galleries = [];
  const galleriesLength = article.articleGallery?.length;
  for (var i = 0; i < galleriesLength; i++) {
    galleries.push(article.articleGallery?.[i]);
  }

  const tags = [];
  const tagsLenght = article.tags?.length;
  for (var i = 0; i < tagsLenght; i++) {
    tags.push(article.tags?.[i].name);
  }
  const subArticle = [];
  const subArticlesLength = article.subArticles?.length;
  for (var i = 0; i < subArticlesLength; i++) {
    subArticle.push(article.subArticles?.[i]);
  }
  const mSubArticle = [];
  const mSubArticlesLength = mainArticles?.subArticles?.length;
  for (var i = 0; i < mSubArticlesLength; i++) {
    mSubArticle.push(mainArticles.subArticles?.[i]);
  }
  // jsonStr.forEach((g, index) => (
  //   galleries.push([index])
  // ));
  // console.log(galleries)

  // var jsonObj = JSON.parse(jsonStr);
  // for(var i in jsonStr){
  //   console.log(jsonStr?.[i].id);
  // }
  // const map = new Map(jsonStr.map((obj) => [obj.key, obj.value]));
  // console.log(map);
  // console.log(mainArticles.subArticles?.[0])
  function isImage(url) {
    return /\.(jpg|jpeg|png|webp|avif|gif|svg)$/.test(url);
  }
  return (
    <article className="article d-flex flex-column" style={{ marginTop: "6.5rem", gap: "4.5rem" }}>
      <div className="d-flex flex-column gap-5">
        <p className="text-center" style={{ fontSize: "16px", color: "#8D8D8D" }}>
          Article/{article.country?.name}/{article.city?.name}/{article.category?.name}/{article.title}
        </p>

        <h1 className="text-center font-bolder" style={{ fontSize: "48px" }}>
          {article.title}
        </h1>
        <Banner>
        <img src={!isImage(article.image) ? blankImg : article.image} alt="banner"  />

        </Banner>
      </div>
      <div className="container d-flex flex-column gap-5 pt-4 col-9" style={{ borderTop: "2px solid black" }}>
        <section className="profile d-flex flex-sm-column flex-md-row justify-content-between gap-3">
          <div className="d-flex align-items-center gap-3">
            <img src="https://source.unsplash.com/300x300?person" style={{ width: "80px" }} className="rounded-circle" alt={"props.author"} />
            <div>
              <p>
                <span className="fw-bolder" style={{ fontSize: "24px" }}>
                  <Link to={`/user-articles/${article.user?.username}`}>{article.user?.traveler?.name} </Link>
                </span>
                <br />
                <span style={{ fontSize: "18px", color: "gray" }}>{article.user?.traveler?.occupation === null && "Traveler"}</span>
                <br />
                <span style={{ fontSize: "16px", fontWeight: "400" }}>Apr 15, 2020 - 4 min read</span>
              </p>
            </div>
          </div>
          <div className="d-flex align-items-center">
            <p>{article.likes} Likes </p>
            <div className="ms-2  p-2 px-3" style={{ color: "#5A5A5A" }}>
              <Like id={params.id} />
            </div>
            <div className=" p-2 px-3" style={{ color: "#5A5A5A" }}>
              <Save id={params.id} />
            </div>
            <div className=" p-2 px-3" style={{ color: "#5A5A5A" }}>
              <i className="fa fa-share fa-xl"></i>
            </div>
          </div>
        </section>
        {article.isSubArticle === true ? (
          <div className="row">
            <div className="col-8">
              <section className="main-article">{article.content}</section>
            </div>
            <div className="col-4">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d1662873.2451231668!2d139.76981209999997!3d35.50924044999999!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x605d1b87f02e57e7%3A0x2e01618b22571b89!2sTokyo%2C%20Jepang!5e0!3m2!1sid!2sid!4v1672185595475!5m2!1sid!2sid"
                width="300"
                height="200"
                style={{ border: 0, marginBottom: "20px" }}
                allowFullScreen=""
                aria-hidden="false"
                tabIndex="0"
              />
              <h3 className="mt-4 mb-">
                <Link to={`/articles/${mainArticles.id}`}>{mainArticles.title} </Link>
              </h3>
              {mSubArticle.length ? mSubArticle?.map((subArticle, index) => <TitleArticle key={subArticle.id} subArticle={subArticle} />) : "LOADING"}
            </div>
            <Comment />
          </div>
        ) : (
          <div className="row">
            <div className="col-12">
              <section className="main-article">{article.content}</section>
              {subArticle.length
                ? subArticle?.map((subArticle, index) => (
                    <div className="mt-4">
                      <h3>
                        <Link to={`/articles/${subArticle.id}`}>{subArticle?.title}</Link>
                      </h3>

                      <section className="main-article">{subArticle?.content}</section>
                    </div>
                  ))
                : "LOADING"}
            </div>
          </div>
        )}
        <section className="gallery" style={{ borderRadius: "30px" }}>
          {galleries.length ? <Gallery /> : ""}
        </section>

        <div className="d-flex flex-wrap align-items-center gap-2">
          <p>Tags :</p>
          {tags.length ? tags.map((tag, index) => <button className="btn btn-outline-dark px-3">{tag}</button>) : "LOADING"}
        </div>
        <section
          className="author-desc py-4 px-1"
          style={{
            borderTop: "1px dashed black",
            borderBottom: "1px dashed black",
          }}
        >
          <div className="d-flex align-items-center gap-3">
            <img src="https://source.unsplash.com/300x300?person" style={{ width: "80px" }} className="rounded-circle" alt={"author"} />
            <p style={{ fontSize: "16px" }}>
              <span style={{ fontWeight: "700" }}>{article.user?.traveler?.name} </span>
              <span style={{ fontWeight: "400" }}>{article.user?.traveler?.bio}</span>
            </p>
          </div>
        </section>
        <section id="commentsHeader" className="d-flex justify-content-between align-items-center gap-3">
          <p style={{ fontSize: "20px", fontWeight: "700" }}> Comments</p>
          <div className="d-flex align-items-center gap-3"></div>
        </section>
        <section
          className="mx-2 py-4 "
          style={{
            borderTop: "1px dashed black",
            borderBottom: "1px dashed black",
          }}
          id="comments"
        >
          <Comments currentId={params.id} />
        </section>

        <section>
          <h2 className="text-center font-bolder mb-3" style={{ fontSize: "48px" }}>
            What to read next
          </h2>

          <div className="d-flex flex-wrap justify-content-center gap-3">{articles.length ? articles.slice(0, 6).map((article, index) => <CardArticleDescBottom key={index} article={article} />) : "LOADING"}</div>
        </section>
      </div>
    </article>
  );
}
