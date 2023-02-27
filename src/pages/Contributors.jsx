/* eslint-disable jsx-a11y/anchor-is-valid */
import { useState, useEffect } from "react";
import { UserNotification, Contributor, RecommendedArticles, RecommendedBuddies, RecommendedTopics, contributor } from "../components";
import "./style.css";
import axios from "axios";
import { useNavigate } from "react-router-dom";

import * as articlesData from "../data/articles";
import { useNavigation } from "react-router-dom";

export function Contributors() {
  const [contributors, setContributors] = useState([]);
  useEffect(async () => {
    const queryParam = "&limit=100";
    const res = await articlesData.getContributors(queryParam);

    if (res.code !== 200) {
    }
    setContributors(() => res.data);

    console.log({ res });
  }, []);

  return (
    <div className="articles d-flex flex-column" style={{ marginTop: "6.5rem", gap: "4.5rem" }}>
      <div className="container d-flex flex-column gap-5">
        <h1>Contributors</h1>
        
        <div className="row g-4 justify-content-center">
          <div className="col-sm-12 col-md-8">
            <div className="flex flex-column gap-4">
              {contributors.length
                ? contributors.map((contributor) => (
                    <Contributor 
                      contributor={contributor}
                    />
                  ))
                : ""}
              
            </div>
          </div>
          <div className="col-md-4 mt-3 g-5 d-flex flex-column">
            <RecommendedTopics />
            <RecommendedArticles />
            <RecommendedBuddies context="Recommended Buddies" />
          </div>
        </div>
      </div>
    </div>
  );
}
