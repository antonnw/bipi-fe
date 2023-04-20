import { PostForm } from "../components";
import { json, useParams, Link } from "react-router-dom";
import * as articlesData from "../data/articles";
import { useState, useEffect } from "react";

export function Post() {
  const params = useParams();

  const queryParameters = new URLSearchParams(window.location.search);
  const mode = queryParameters.get("mode");
  // if (activeCategory === undefined) {
  //   setTimeout(() => {
  //     setActiveCategory("Likes (" + favorite + ")");
  //   }, 1000);
  // }
  
  return (
    <div className="newPost mt-3">
      <div className="container">
      <h2 className="d-none">Posting Article</h2>
      <h3 className="d-none">article form</h3>
      <p className="d-none">new Article</p>
        <PostForm mode={mode} idArticle={params.id}/>
      </div>
    </div>
  );
}
