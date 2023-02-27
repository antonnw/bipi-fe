import { useState, useEffect } from "react";
import * as articlesData from "../data/articles";
import { Link } from "react-router-dom";
import defaultImageUser from "../assets/images/defaultUser.png";

export const Contributor = ({ contributor }) => {
  return (
    <div className="col-12 pb-5">
      <div className="d-flex flex-column gap-3">
        <div key={contributor.id} className="d-flex align-items-center gap-3">
          <img src={contributor?.traveler?.image !== null && contributor.traveler !== null ? contributor.traveler?.image : defaultImageUser} style={{ width: "75px", height: "75px" }} className="rounded-circle" alt={"item.name"} />
          <div>
            <p>
              <Link to={`/user-articles/${contributor.username}`}>
                <span className="fw-bolder">{contributor.traveler?.name ?? "no name"}</span>
              </Link>
              <br />
              {contributor.traveler?.bio ?? "no bio"}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
