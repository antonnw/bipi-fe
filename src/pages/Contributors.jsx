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
  useEffect(() => {
    const getContributors = async () => {
      const queryParam = "&limit=100";
      const res = await articlesData.getContributors(queryParam);

      if (res.code !== 200) {
      }
      setContributors(() => res.data);
    };

    getContributors();
  }, []);


  return (
    <div className="articles d-flex flex-column" style={{ marginTop: "6.5rem", gap: "3.5rem" }}>
      <div className="container">
        <div className="row justify-content-between">
          <div className="col-sm-12 col-md-7">
            <h1 className="section-title">Buddies</h1>
            <h2 className="d-none">writer in bipi</h2>
            <div className="flex flex-column pt-3">{contributors.length ? contributors.map((contributor, index) => <Contributor key={index} contributor={contributor} />) : ""}</div>
          </div>
          <div className="col-md-4 mt-0 ">
            <RecommendedTopics />
            <RecommendedArticles />
            {/* <RecommendedBuddies context="Recommended Buddies" /> */}
          </div>
        </div>
      </div>
    </div>
  );
}
