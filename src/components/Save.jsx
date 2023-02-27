import React, { useState, useEffect } from "react";
import { Button } from "bootstrap";
import axios from "axios";

export function Save(props) {
  const [articlesFavorite, setArticlesFavorite] = useState([]);
  useEffect(() => {
    async function fetchData() {
      axios.defaults.headers.common["Authorization"] = `Bearer ${token}`;

      const response = await axios.get("http://localhost:3000/bookmarked/articles?limit=100").then((response) => setArticlesFavorite(response.data));
      return response;
    }
    fetchData();
  }, []);

  const [changeColor, setChangeColor] = useState("bg-dark");
  const [bg, setBg] = useState("bg-blue");
  const idArticle = props.id;
  const token = JSON.parse(localStorage.getItem("tokens")).data.access_token;
  let bgColor;
  const likePost = async (e) => {
    e.preventDefault();
    axios.defaults.headers.common["Authorization"] = `Bearer ${token}`;
    await axios
      .post("http://localhost:3000/articles/" + idArticle + "/bookmark")
      .then(() => {
        if (changeColor === "bg-blue") {
          setChangeColor("bg-dark");
          setBg("bg-dark");
        }
        if (changeColor === "bg-dark") {
          setChangeColor("bg-blue");
          setBg("bg-blue");
        }
        if (bgColor === "bg-blue") {
          setChangeColor("bg-dark");
          setBg("bg-dark");
        }
      })
      .catch((error) => {
        alert(error.response.data);
      });
  };

  articlesFavorite.data?.map((order, index) => {
    if (order.id === idArticle) {
      bgColor = bg;
    }
  });

  return (
    <button id="btn-favorite" onClick={likePost} className="btn btn-favorite p-0">
      <i className={`fa fa-bookmark fa-xl ${bgColor} ${changeColor}`}></i>
    </button>
  );
}
