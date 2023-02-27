/* eslint-disable jsx-a11y/anchor-is-valid */
import { useContext } from "react";
import { Link, NavLink } from "react-router-dom";
import { ButtonModal, SearchBar, PopNotification } from "./";
import logo from "../assets/images/BipiLogoBlack.png";
import AuthContext from "./shared/AuthContext";
import axios from "axios";
import { useState, useEffect } from "react";
import styled from "styled-components";
import defaultImageUser from "../assets/images/defaultUser.png";
import { useNavigate } from "react-router-dom";

const NotifCount = styled.span`
  height: 18px;
  line-height: 12px;
  min-width: 18px;
  font-size: 10px;
  margin-left: 24px;
`;

export function Navbar(props) {
  const navigate = useNavigate();
  const { user, logout } = useContext(AuthContext);

  const [notifications, setNotifications] = useState([]);

  const token = JSON.parse(localStorage.getItem("tokens"))?.data?.access_token;

  useEffect(() => {
    async function fetchData() {
      axios.defaults.headers.common["Authorization"] = `Bearer ${token}`;
      // You can await here
      const response = await axios.get("http://localhost:3000/notifications?limit=10").then((response) => setNotifications(response.data));
      return response;
    }
    fetchData();
  }, []);
  const [userProfile, setUserProfile] = useState([]);
  useEffect(() => {
    async function fetchData() {
      axios.defaults.headers.common["Authorization"] = `Bearer ${token}`;
      // You can await here
      const response = await axios.get("http://localhost:3000/users/account/articles").then((response) => setUserProfile(response.data));
      return response;
    }
    fetchData();
  }, []);

  const navigation = [
    { name: "Buddies", icon: "fa-lg fa-regular fa-user pe-2", href: "/contributors" },
    { name: "News", icon: "fa-lg fa-regular fa-newspaper pe-2", href: "/news" },
    { name: "Explore", icon: "fa-lg fa-regular fa-compass pe-2", href: "/articles" },
    { name: "Favorite", icon: "fa-lg fa-regular fa-heart pe-2 ", href: "/favorite" },
  ];
  const [isNavCollapse, setIsNavCollapse] = useState(true);
  const handleNavCollapse = () => setIsNavCollapse(!isNavCollapse);
  const [focusSearchBar, setFocusSearchBar] = useState(false)

  const notifCount = [];
  notifications.data?.filter((notif) => notif.isRead === false).map((notif) => notifCount.push(notif))
  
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

  return (
    <div className="navbar">
      <nav className="navbar navbar-expand-lg navbar-light bg-light fixed-top shadow">
        <div className="container-fluid ps-5 pe-5">
          <a className="navbar-brand" href="/">
            <img src={logo} alt="" width="63px" />
          </a>

          <button
            className="navbar-toggler"
            onClick={handleNavCollapse}
            type="button"
            data-toggle="collapse"
            data-target="#navbarSupportedContent"
            aria-controls="navbarSupportedContent"
            aria-expanded={!isNavCollapse ? true : false}
            aria-label="Toggle navigation"
          >
            <span className="navbar-toggler-icon"></span>
            <span className="navbar-toggler-icon"></span>
            <span className="navbar-toggler-icon"></span>
          </button>
          <div className={`${isNavCollapse ? "collapse" : ""} navbar-collapse`} id="navbarSupportedContent">
            <div className={`me-auto ms-xl-3 mb-2 mb-lg-0 ${focusSearchBar && "col"}`} onClick={() => setFocusSearchBar(!focusSearchBar)}>
              <SearchBar placeholder="Where do you travel?" page="article" />
            </div>

            <ul className="ms-2 navbar-nav d-flex align-content-center pt-1 ">
            {navigation.length?
            navigation?.map((item) => 
            <NavLink
                key={item.name}
                to={item.href}
                onClick={() => window.location.href=item.href}
                className={({ isActive }) => {
                  return isActive ? "pe-lg-3 bg-light text-secondary d-flex bg-gradiend rounded " : "d-flex pe-lg-2 text-decoration-none text-success";
                }}
              >
              <li className="nav-item ">
                <a 
                className="nav-link active" aria-current="page" href="/news">
                  <i className={item.icon}></i>
                 <span className={`${focusSearchBar? "d-lg-none" : "ps-2"}`}>{item.name}</span> 
                </a>
              </li></NavLink>
              
            ) : ""}
              
              <li className="nav-item dropdown d-flex d-none d-lg-block">
                <a className="active nav-link position-relative notification dropdown-toggle" href="#" id="navbarDropdown" role="button" data-bs-toggle="dropdown" aria-expanded="false" onClick={() => setFocusSearchBar(false)}>
                  <NotifCount className="position-absolute top-3 start-0 p-1 translate-middle badge rounded-pill bg-danger">{notifCount.length < 100 ? notifCount.length : "99+"}</NotifCount>
                  <i className="fa-lg fa-regular fa-bell pe-3 "></i>
                  <span className={`${focusSearchBar && "d-lg-none"}`}>Notification</span> 
                </a>
                <ul className="dropdown-menu" aria-labelledby="navbarDropdown" style={{ width: "400px", borderRadius: "5%", minHeight: "200px", maxHeight: "600px", marginLeft: "-200px" }}>
                  <h5 className="pt-2 ps-3">Notification</h5>
                  <hr />
                  <ul className="ps-0 pb-0" style={{ overflow: "scroll", maxHeight: "480px", listStyleType: "none" }}>
                    {notifications?.data?.length ? (
                      notifications?.data?.map((notification, index) => (
                        <a key={index} className="dropdown-item" href="#">
                          <PopNotification 
                          author="trhss" 
                          activity={notification.subject} 
                          content={notification.description} 
                          time={notification.createdAt} 
                          read={notification.isRead} 
                          type={notification.type}
                          imageUser={notification?.userFrom?.traveler?.image}
                          imageArticle={notification?.article?.image}
                          readNotif={readNotif} />
                        </a>
                      ))
                    ) : (
                      <p className="ps-4">No Notifications</p>
                    )}
                  </ul>
                  <a className="p-3 mb-5 text-decoration-none" href="/notification" style={{ color: "blue", fontSize: "12px" }}>
                    Show All Notification
                  </a>
                </ul>
              </li>
              <li className="nav-item d-md-block d-lg-none ">
                <a className="nav-link position-relative active" href="/notification">
                  <NotifCount className="active position-absolute p-1 ms-3 translate-middle badge rounded-pill bg-danger">{notifCount.length < 100 ? notifCount.length : "99+"}</NotifCount>
                  <i className="fa-lg fa-regular fa-bell"></i> <span className="ps-3">Notification</span> 
                </a>
              </li>

              <li className="nav-item dropdown mt-0">
                {!user && <ButtonModal url="#authModal" text="Sign In" />}
                {user && (
                  <div>
                    <a className="nav-link dropdown-toggle pe-5" href="#" id="navbarDropdown" role="button" data-bs-toggle="dropdown" aria-expanded="false">
                      <img src={userProfile?.data?.traveler?.image !== null && userProfile?.data?.traveler !== null ? userProfile.data?.traveler?.image : defaultImageUser} style={{ height: "35px", width: "35px", borderRadius: "25px" }} />
                      <p className="d-inline ms-3 d-lg-none text-decoration-none">Name</p>
                    </a>
                    <ul className="dropdown-menu" style={{marginLeft: "-15px"}} aria-labelledby="navbarDropdown">
                      <li>
                        <b>
                          <a className="dropdown-item" href={`/user-profile/${userProfile?.data?.username}`}>
                            {userProfile?.data?.username}
                          </a>
                        </b>
                      </li>
                      <li>
                        <a className="dropdown-item" href="/user-posts">
                          My Journey
                        </a>
                      </li>

                      <li>
                        <a className="dropdown-item" href="/statistic">
                          Insight
                        </a>
                      </li>
                      <li>
                        <a className="dropdown-item" href="/settings">
                          Settings
                        </a>
                      </li>
                      <li>
                        <hr className="dropdown-divider" />
                      </li>
                      <li>
                        <a className="dropdown-item" href="#">
                          Privacy
                        </a>
                      </li>
                      <li>
                        <a className="dropdown-item" href="#">
                          Term of Service
                        </a>
                      </li>
                      <li>
                        <a className="dropdown-item" href="#">
                          Help
                        </a>
                      </li>
                      <li>
                        <a className="dropdown-item" href="#" onClick={() => logout()}>
                          Sign Out
                        </a>
                      </li>
                    </ul>{" "}
                  </div>
                )}
              </li>
            </ul>
          </div>
        </div>
      </nav>
    </div>
  );
}
