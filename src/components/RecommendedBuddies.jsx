import { useState, useEffect } from "react";
import * as articlesData from "../data/articles";
import { Link } from "react-router-dom";

export const RecommendedBuddies = (props) => {
  const [contributors, setContributors] = useState([]);
  useEffect(async () => {
    const queryParam = "&limit=6";
    const res = await articlesData.getContributors(queryParam);

    if (res.code !== 200) {
    }
    setContributors(() => res.data);

    // console.log({ res });
  }, []);
  return (
    <div className="col-12 pt-5">
      <h4>{props.context}</h4>
      <div className="d-flex flex-column gap-3">
        {contributors.length
          ? contributors.map((contributor, index) => (
              <div key={contributor.id} className="d-flex align-items-center gap-3">
                <img src="https://source.unsplash.com/300x300?person" style={{ width: "75px" }} className="rounded-circle" alt={"item.name"} />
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
            ))
          : "LOADING"}
      </div>
    </div>
  );
};
