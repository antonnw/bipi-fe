/* eslint-disable jsx-a11y/anchor-is-valid */
import { useState, useEffect } from "react";
import { UserNotification, RecommendedArticles, RecommendedBuddies, RecommendedTopics } from "../components";
import "./style.css";
import axios from "axios";
import { useNavigate } from "react-router-dom";

import * as articlesData from "../data/articles";
import { useNavigation } from "react-router-dom";

export function Notification() {
  const navigate = useNavigate();

  const [notifications, setNotifications] = useState([]);

  const token = JSON.parse(localStorage.getItem("tokens")).data.access_token;

  useEffect(() => {
    async function fetchData() {
      axios.defaults.headers.common["Authorization"] = `Bearer ${token}`;
      // You can await here
      const response = await axios.get("http://localhost:3000/notifications?limit=100").then((response) => setNotifications(response.data));
      return response;
    }
    fetchData();
  }, [token]);
  const [activeCategory, setActiveCategory] = useState("Show All");

  const readNotif = async (idNotif, idArticle) => {
    axios.defaults.headers.common["Authorization"] = `Bearer ${token}`;
    const updatecomment = await axios
      .patch(`http://localhost:3000/notifications/${idNotif}`, {})
      .then(() => {
        // setComments([...comments])
        // window.location.reload();
        navigate("/articles/" + idArticle);
      })
      .catch((error) => {
        alert(error.response?.data);
      });
  };
  const deleteNotif = async (idNotif) => {
    if (window.confirm("Are you sure that you want to remove notification?")) {
      axios.defaults.headers.common["Authorization"] = `Bearer ${token}`;
      const updatecomment = await axios
        .delete(`http://localhost:3000/notifications/${idNotif}`, {})
        .then(() => {
          // setComments([...comments])
          window.location.reload();
        })
        .catch((error) => {
          alert(error.response?.data);
        });
    }
  };

  const deleteAllNotif = async () => {
    if (window.confirm("Are you sure that you want to remove all notifications?")) {
      axios.defaults.headers.common["Authorization"] = `Bearer ${token}`;
      await axios
        .delete(`http://localhost:3000/notifications/action/removeAllReaded`, {})
        .then(() => {
          window.location.reload();
        })
        .catch((error) => {
          console.log(error.response?.data);
        });
    }
  };

  const readAll = async () => {
    if (window.confirm("Are you sure that you want to read all notifications?")) {
      axios.defaults.headers.common["Authorization"] = `Bearer ${token}`;
      await axios
        .patch(`http://localhost:3000/notifications/action/readAll`, {})
        .then(() => {
          window.location.reload();
        })
        .catch((error) => {
          console.log(error.response?.data);
        });
    }
  };
  console.log(notifications.data)

  return (
    <div className="articles d-flex flex-column" style={{ marginTop: "6.5rem", gap: "4.5rem" }}>
      <div className="container d-flex flex-column gap-5">
        <h2 className="section-title">Notification</h2>
        <div className="d-flex flex-wrap justify-content-between align-items-center gap-2 " style={{ borderBottom: "1px grey solid" }}>
          <div className="d-flex flex-wrap gap-4">
            {["Show All", "Comments", "Like"].map((item, index) => (
              <div className={`p-2 ${activeCategory === item && "border-bottom-blue"}`}>
                <a href="#" onClick={() => setActiveCategory(item)} className={`text-black text-decoration-none ${activeCategory === item && "text-blue"}`} style={{ fontSize: "18px", color: "black" }}>
                  {item}
                </a>
              </div>
            ))}
          </div>
          <div>
            <button type="button" onClick={() => readAll()} className="rounded mb-2 me-2 btn btn-outline-dark btn-lg">
              Read All
            </button>
            <button type="button" onClick={() => deleteAllNotif()} className="rounded mb-2 btn btn-outline-dark btn-lg">
              Delete All Read
            </button>
          </div>
        </div>
        <div className="row g-4 justify-content-center">
          <div className="col-sm-12 col-md-8">
            <div className="flex flex-column gap-4">
              {activeCategory === "Show All" && notifications.data?.length
                ? notifications.data?.map((notification, index) => (
                    <UserNotification
                      deleteNotif={deleteNotif}
                      readNotif={readNotif}
                      id={notification.id}
                      idArticle={notification.relationId}
                      author={notification.userFrom.username}
                      activity={notification.subject}
                      content={notification.description}
                      time={notification.createdAt}
                      read={notification.isRead}
                      imageUser={notification?.userFrom?.traveler?.image}
                      imageArticle={notification?.article?.image}
                    />
                  ))
                : ""}
              {activeCategory === "Comments" && notifications.data?.length
                ? notifications.data
                    ?.filter((notification) => notification.type === 2)
                    .map((notification, index) => (
                      <UserNotification
                        deleteNotif={deleteNotif}
                        readNotif={readNotif}
                        author={notification.userFrom.username}
                        activity={notification.subject}
                        content={notification.description}
                        time={notification.createdAt}
                        read={notification.isRead}
                      />
                    ))
                : ""}
              {activeCategory === "Like" && notifications.data?.length
                ? notifications.data
                    ?.filter((notification) => notification.type === 1)
                    .map((notification, index) => (
                      <UserNotification
                        deleteNotif={deleteNotif}
                        readNotif={readNotif}
                        author={notification.userFrom.username}
                        activity={notification.subject}
                        content={notification.description}
                        time={notification.createdAt}
                        read={notification.isRead}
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
