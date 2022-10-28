import { Button } from "bootstrap";
import "./style.css";
import React, {useState} from "react";

export function Wishlist(props) {
  const [changeColor, setChangeColor] = useState(false);
  function handleClick(){
    setChangeColor(!changeColor)
  }

  return (
    <div class="wishlist">
        <div class="card-img-overlay text-end p-4">
        <button id="btn-favorite" onClick={handleClick}  class="btn"><i className={`fa-solid fa-heart fa-2xl ${(changeColor === true)? 'bg-red' : 'bg-white' }`}></i></button> 
        </div>
    </div>
  );
}
