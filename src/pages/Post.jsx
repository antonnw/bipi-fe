import { PostForm } from "../components";
import { json, useParams, Link } from "react-router-dom";
import * as articlesData from "../data/articles";
import { useState, useEffect } from "react";

export function Post() {

  const queryParameters = new URLSearchParams(window.location.search);
  const mode = queryParameters.get("mode");
  // if (activeCategory === undefined) {
  //   setTimeout(() => {
  //     setActiveCategory("Likes (" + favorite + ")");
  //   }, 1000);
  // }
  const params = useParams();
const [articleEdit, setArticleEdit] = useState()
useEffect(async () => {
  const queryParam = "/" + params.id;
  const res = await articlesData.getArticles(queryParam);

  if (res.code !== 200) {
  }
  setArticleEdit(res.data);

  console.log({ res });
}, [params]);
  return (
    <div className="newPost mt-3">
      <div className="container">
        <PostForm articleEdit={articleEdit} mode={mode} idArticle={params.id}/>
      </div>
    </div>
  );
}
