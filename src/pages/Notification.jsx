/* eslint-disable jsx-a11y/anchor-is-valid */
import { useState, useEffect } from "react";
import { UserNotification, LinkCategory, RecommendedArticles, RecommendedBuddies, RecommendedTopics, Button } from "../components";
import "./style.css";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { BASE_URL } from "../config/config";

export function Notification() {
  const navigate = useNavigate();

  const [notifications, setNotifications] = useState([]);

  const token = JSON.parse(localStorage.getItem("tokens")).data.access_token;

  useEffect(() => {
    async function fetchData() {
      axios.defaults.headers.common["Authorization"] = `Bearer ${token}`;
      // You can await here
      const response = await axios.get(`${BASE_URL}/notifications?limit=100`).then((response) => setNotifications(response.data));
      return response;
    }
    fetchData();
  }, [token]);
  const [activeCategory, setActiveCategory] = useState("Show All");

  const readNotif = async (idNotif, idArticle) => {
    axios.defaults.headers.common["Authorization"] = `Bearer ${token}`;
    const updatecomment = await axios
      .patch(`${BASE_URL}/notifications/${idNotif}`, {})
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
        .delete(`${BASE_URL}/notifications/${idNotif}`, {})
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
        .delete(`${BASE_URL}/notifications/action/removeAllReaded`, {})
        .then(() => {
          window.location.reload();
        })
        .catch((error) => {
           // console.log(error.response?.data);
        });
    }
  };

  const readAll = async () => {
    if (window.confirm("Are you sure that you want to read all notifications?")) {
      axios.defaults.headers.common["Authorization"] = `Bearer ${token}`;
      await axios
        .patch(`${BASE_URL}/notifications/action/readAll`, {})
        .then(() => {
          window.location.reload();
        })
        .catch((error) => {
           // console.log(error.response?.data);
        });
    }
  };
  const [editNotif, setEditNotif] = useState(false);
   // console.log(editNotif);


  return (
    <div className="articles d-flex flex-column" style={{ marginTop: "6.5rem", gap: "4.5rem" }}>
      <div className="container d-flex flex-column gap-5">
        <h1 className="section-title">Notification</h1>
        <h2 className="d-none">Notification</h2>
        <div className="d-flex pb-2  justify-content-between align-items-center gap-2 " style={{ borderBottom: "1px solid grey", paddingBottom: "15px" }}>
          <div className="d-flex scroll  gap-4">
            {["Show All", "Comments", "Like"].map((item, index) => (
              <LinkCategory item={item} key={index} activeCategory={activeCategory} setActiveCategory={setActiveCategory} onClick={() => setActiveCategory(item)} />
            ))}
          </div>
          <div className="d-flex">
            {editNotif === true ?
            <>
              <Button onClick={() => readAll()} text="Read All" />
            <Button onClick={() => () => deleteAllNotif()} text="Delete All Readed" />
            </>
            :
            ""
            }
          <Button onClick={() => setEditNotif(!editNotif)} text={`${editNotif === false ? "Edit":"Cancel"}`} />
            
          </div>
        </div>
        <div className="row g-4 pt-0 justify-content-between">
          <div className="col-sm-12 col-md-7">
            <div className="flex flex-column gap-4">
              {activeCategory === "Show All" && notifications.data?.length
                ? notifications.data?.map((notification, index) => (
                    <UserNotification
                    key={index}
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
                      userFrom={notification?.userFrom.traveler.name}
                    />
                  ))
                : ""}
              {activeCategory === "Comments" && notifications.data?.length
                ? notifications.data
                    ?.filter((notification) => notification.type === 2)
                    .map((notification, index) => (
                      <UserNotification
                      key={index}
                        deleteNotif={deleteNotif}
                        readNotif={readNotif}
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
              {activeCategory === "Like" && notifications.data?.length
                ? notifications.data
                    ?.filter((notification) => notification.type === 1)
                    .map((notification, index) => (
                      <UserNotification
                      key={index}
                        deleteNotif={deleteNotif}
                        readNotif={readNotif}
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
