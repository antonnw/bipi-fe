import styled from "styled-components";
import "./../pages/style.css";

const Buttons = styled.button`
  @import url("https://fonts.googleapis.com/css2?family=DM+Sans:wght@500&family=Kanit&family=Press+Start+2P&display=swap");
  font-family: "DM Sans", sans-serif;
  
  min-width:85px;
  border-radius: 5px;
  text-decoration: "none";
  border: 1px solid black;
  background-color: white;
  font-size: 14px;

  &.black {
    background-color: black;
    color: white;
  }

  &:hover {
    color: white;
    background-color: black;
  }
  /* Small devices (portrait tablets and large phones, 600px and up) */
  @media only screen and (min-width: 768px) {
    font-size: 16px;
  }

  /* Large devices (laptops/desktops, 992px and up) */
  @media only screen and (min-width: 992px) {
    font-size: 18px;
  }
`;

export function Button(props) {
  const {type, disabled, colorBg, text, isHidden, url, onClick} = props;

  return (
    <Buttons type={type} disabled={disabled} className={`me-2 text-nowrap mb-2 pe-3 ps-3 ${colorBg === "black" && "black"} ${text === undefined && "d-none"} ${isHidden ? 'd-none' : ''}`} href={url} onClick={onClick}>
      {props.text}
    </Buttons>
  );
}
