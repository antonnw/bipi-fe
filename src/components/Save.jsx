import React, { useState, useEffect, useContext } from "react";
import { Button } from "bootstrap";
import axios from "axios";
import styled from "styled-components";
import AuthContext from "./../components/shared/AuthContext";

const ButtonStyled = styled.div`
  font-size: 18px;
  border: none;
  text-decoration: none;
  outline: none;


  @media only screen and (min-width: 768px) {
    font-size: 20px;
  }

  @media only screen and (min-width: 992px) {
    font-size: 24px;
  }
`;

export function Save(props) {
  const [articlesFavorite, setArticlesFavorite] = useState([]);
  useEffect(() => {
    async function fetchData() {
      axios.defaults.headers.common["Authorization"] = `Bearer ${token}`;

      const response = await axios.get("http://localhost:3000/bookmarked/articles?limit=100").then((response) => setArticlesFavorite(response?.data));
      return response;
    }
    fetchData();
  }, []);

  const [changeColor, setChangeColor] = useState("bg-dark");
  const [bg, setBg] = useState("bg-blue");
  const idArticle = props.id;
  const token = JSON.parse(localStorage.getItem("tokens"))?.data.access_token;
  let bgColor;
  const savePost = async (e) => {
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
        alert(error.response?.data);
      });
  };

  articlesFavorite?.data?.map((order, index) => {
    if (order.id === idArticle) {
      bgColor = bg;
    }
  });
  const [click, setClick] = useState(false);


  const { user } = useContext(AuthContext);

  return (
    <>
      {user ? (
        <ButtonStyled id="btn-save" onClick={savePost} className="btn btn-save p-0">
         <i style={{ textDecoration:"none" }} className={`${bgColor === "bg-blue" || changeColor === "bg-blue" ? "fa-solid" : "fa-regular"} fa-bookmark text-decoration-none ${bgColor === "bg-dark" ? undefined : bgColor} ${click === true && changeColor === "bg-blue" || click === true && changeColor === "bg-dark"? changeColor : ""}`}></i>
        </ButtonStyled>
      ) : (
        <ButtonStyled href="#authModal" data-bs-toggle="modal" className="btn btn-save p-0">
          <i className={`${bgColor === "bg-blue" || changeColor === "bg-blue" ? "fa-solid" : "fa-regular"} fa-bookmark fa-sm ${bgColor} ${changeColor}`}></i>
        </ButtonStyled>
      )}
    </>
  );
}
