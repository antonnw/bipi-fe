import React, { useState, useEffect, useContext } from "react";
import axios from "axios";
import styled from "styled-components";
import AuthContext from "./../components/shared/AuthContext";

const ButtonStyled = styled.div`
  font-size:18px;
  outline:none;
  border:none;

  @media only screen and (min-width: 768px) {
    font-size:20px;
  }

  @media only screen and (min-width: 992px) {
    font-size:24px;
  }
`;


export function Like(props) {
  const [articlesFavorite, setArticlesFavorite] = useState([]);
  useEffect(() => {
    async function fetchData() {
      axios.defaults.headers.common["Authorization"] = `Bearer ${token}`;

      const response = await axios.get("http://localhost:3000/liked/articles?limit=100").then((response) => setArticlesFavorite(response?.data));
      return response;
    }
    fetchData();
  }, []);

  const [changeColor, setChangeColor] = useState("bg-dark");
  const [click, setClick] = useState(false);
  const [bg, setBg] = useState("bg-red");
  const idArticle = props.id;
  console.log(idArticle)
  const token = JSON.parse(localStorage.getItem("tokens"))?.data.access_token;
  let bgColor;
  const likePost = async () => {
    axios.defaults.headers.common["Authorization"] = `Bearer ${token}`;
    await axios
      .post("http://localhost:3000/articles/" + idArticle + "/like")
      .then((like) => {
        // console.log(like.data.data.articleLikes)
        props.setLike(like.data.data.articleLikes)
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
        console.log(like)
        
      })
      .catch((error) => {
        // alert(error.response?.data);
      });
  };
  articlesFavorite?.data?.map((order, index) => {
    if (order.id === idArticle) {
      bgColor = bg;
    }
  });
  // console.log(bgColor)
  const { user } = useContext(AuthContext);
  return (
    <>
      {user ? (
        <ButtonStyled id="btn-favorite " onClick={likePost} className="btn btn-favorite p-0">
      <i className={`${bgColor === "bg-red" || changeColor === "bg-red" ? "fa-solid" : "fa-regular"} fa-heart text-decoration-none ${bgColor === "bg-dark" ? undefined : bgColor} ${click === true && changeColor === "bg-red" || click === true && changeColor === "bg-dark"? changeColor : ""}`}></i>
    </ButtonStyled>
      ) : (
        <ButtonStyled href="#authModal" data-bs-toggle="modal" className="btn btn-favorite p-0">
          <i className={`${bgColor === "bg-red" || changeColor === "bg-red" ? "fa-solid" : "fa-regular"} fa-heart fa-sm ${bgColor} ${changeColor}`}></i>
        </ButtonStyled>
      )}
    </>
    
  );
}
