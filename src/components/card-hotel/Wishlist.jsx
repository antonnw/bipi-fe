import React, { useState } from "react";
import { Button } from "bootstrap";

import "./style.css";

export function Wishlist(props) {
  const [changeColor, setChangeColor] = useState(false);
  function handleClick() {
    setChangeColor(!changeColor);
  }

  return (
    <div className="wishlist">
      <button
        id="btn-favorite"
        onClick={handleClick}
        className="btn btn-favorite"
      >
        <i
          className={`fa-solid fa-heart fa-2xl ${
            changeColor === true ? "bg-red" : "bg-white"
          }`}
        ></i>
      </button>
    </div>
  );
}
