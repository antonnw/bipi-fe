import styled from "styled-components";
import { Link, useLocation } from "react-router-dom";
import "./../pages/style.css";

const Buttons = styled.button`
  @import url("https://fonts.googleapis.com/css2?family=DM+Sans:wght@500&family=Kanit&family=Press+Start+2P&display=swap");
  font-size: 20px;
  width: 104px;
  border-radius: 10px;
  padding-top: 5px;
  font-family: "DM Sans", sans-serif;
  text-decoration: "none";
  border: 2px solid black;
  ${"" /* background-color: ${props.colorBg}; */}
  ${"" /* color: ${props.colorText}; */}
  background-color:"white";

  &:hover {
    color: white;
    background-color: grey;
  }
`;
export function Button(props) {
  return (
    <Buttons type={props.type} className="me-2" href={props.url} onClick={props.onClick}>
      {props.text}
    </Buttons>
  );
}
