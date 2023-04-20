import { useState, useEffect } from "react";
import * as articlesData from "../data/articles";
import { Link } from "react-router-dom";
import styled from "styled-components";
import defaultImageUser from "../assets/images/defaultUser.svg";
const CardText = styled.p`
  @import url("https://fonts.googleapis.com/css2?family=DM+Sans:wght@500&family=Kanit&family=Press+Start+2P&display=swap");
  font-family: "DM Sans", sans-serif;
  overflow: hidden;
  display: -webkit-box;
  -webkit-line-clamp: 3;
  -webkit-box-orient: vertical;
  padding-top: 10px;
  line-height: 21px;
`;
export const Contributor = ({ contributor }) => {
  function isImage(url) {
    return /(.jpg|.jpeg|.png|.webp|.avif|.gif|.svg|_)$/.test(url);
  }
  return (
    <div className="col-12 pb-4">
      <div className="d-flex flex-column gap-3">
        <div key={contributor.id} className="d-flex align-items-center gap-3">
          <img src={isImage(contributor?.traveler?.image) ? contributor?.traveler?.image : defaultImageUser} style={{ width: "75px", height: "75px" }} className="rounded-circle" alt={"item.name"} />
          <CardText>
            <Link to={`/user-articles/${contributor.username}`} className="text-decoration-none">
              <span className="fw-bolder">{contributor.traveler?.name ?? "no name"}</span>
            </Link>
            <br />
            {contributor.traveler?.bio ?? "no bio"}
          </CardText>
        </div>
      </div>
    </div>
  );
};
