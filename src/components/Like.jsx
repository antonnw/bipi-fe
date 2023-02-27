import React, { useState, useEffect } from "react";
import { Button } from "bootstrap";
import axios from "axios";

export function Like(props) {
  const [articlesFavorite, setArticlesFavorite] = useState([]);
  useEffect(() => {
    async function fetchData() {
      axios.defaults.headers.common["Authorization"] = `Bearer ${token}`;

      const response = await axios.get("http://localhost:3000/liked/articles?limit=100").then((response) => setArticlesFavorite(response.data));
      return response;
    }
    fetchData();
  }, []);

  const [changeColor, setChangeColor] = useState("bg-dark");
  const [click, setClick] = useState(false);
  const [bg, setBg] = useState("bg-red");
  const idArticle = props.id;
  const token = JSON.parse(localStorage.getItem("tokens")).data.access_token;
  let bgColor;
  const likePost = async () => {
    axios.defaults.headers.common["Authorization"] = `Bearer ${token}`;
    await axios
      .post("http://localhost:3000/articles/" + idArticle + "/like")
      .then(() => {
        setClick(true)
        if (changeColor === "bg-red") {
          setChangeColor("bg-dark");
          setBg("bg-dark");
        setClick(false)

        }
        if (changeColor === "bg-dark") {
          setChangeColor("bg-red");
          setBg("bg-red");     
        }
        if (bgColor === "bg-red") {
          setChangeColor("bg-dark");
          setBg("bg-dark");
        setClick(false)


        }
        if (bgColor === "bg-dark") {
          setChangeColor("bg-red");
          setBg("bg-red");     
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
  // console.log(bgColor)
  return (
    <div id="btn-favorite " onClick={likePost} className="btn btn-favorite p-0">
      <i className={`fa-solid fa-heart fa-xl text-decoration-none ${bgColor} ${click === true && changeColor === "bg-red" || click === true && changeColor === "bg-dark"? changeColor : ""}`}></i>
    </div>
  );
}
