/* eslint-disable jsx-a11y/anchor-is-valid */
import { Link } from "react-router-dom";

import { CircleButton } from "../button/CircleButton";
import logo from "../../assets/images/BipiLogoBlack.png";
import "./style.css";

export function Navbar(props) {
  return (
    <div className="header">
      <nav className="navbar navbar-expand-lg navbar-light bgred bg-light">
        <div className="container-fluid pt-3 pb-3 ps-5 pe-5">
          <a className="navbar-brand" href="#">
            <img src={logo} alt="" width="60px" />
          </a>
          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#navbarSupportedContent"
            aria-controls="navbarSupportedContent"
            aria-expanded="false"
            aria-label="Toggle navigation"
          >
            <span className="navbar-toggler-icon"></span>
            <span className="navbar-toggler-icon"></span>
            <span className="navbar-toggler-icon"></span>
          </button>
          <div
            className="collapse navbar-collapse justify-content-center"
            id="navbarSupportedContent"
          >
            <ul className="navbar-nav ms-auto mb-2 mb-lg-0 ">
              <li className="nav-item pe-4">
                <Link to="/" className="nav-link active">
                  Home
                </Link>
              </li>
              <li className="nav-item pe-4">
                <Link to="/notes" className="nav-link">
                  Article
                </Link>
              </li>
              <li className="nav-item dropdown pe-4">
                <a
                  className="nav-link dropdown-toggle"
                  href="#"
                  id="navbarDropdown"
                  role="button"
                  data-bs-toggle="dropdown"
                  aria-expanded="false"
                >
                  Country
                </a>
                <ul className="dropdown-menu" aria-labelledby="navbarDropdown">
                  <li>
                    <a className="dropdown-item" href="#">
                      Action
                    </a>
                  </li>
                  <li>
                    <a className="dropdown-item" href="#">
                      Another action
                    </a>
                  </li>
                  <li>
                    <hr className="dropdown-divider" />
                  </li>
                  <li>
                    <a className="dropdown-item" href="#">
                      Something else here
                    </a>
                  </li>
                </ul>
              </li>
              <li className="nav-item pe-4">
                <a
                  className="nav-link "
                  href="#"
                  tabIndex="-1"
                  aria-disabled="true"
                >
                  Interest
                </a>
              </li>
              <li className="nav-item pe-4">
                <a
                  className="nav-link "
                  href="#"
                  tabIndex="-1"
                  aria-disabled="true"
                >
                  Service
                </a>
              </li>
              <li className="nav-item">
                <a
                  className="nav-link "
                  href="#"
                  tabIndex="-1"
                  aria-disabled="true"
                >
                  Itinenary
                </a>
              </li>
            </ul>
            <ul className="navbar-nav ms-auto">
              <li>
                <div className="d-flex">
                  <CircleButton
                    color="bgwhite"
                    icon="fa-solid fa-cart-shopping"
                  />
                  <CircleButton
                    color="bgwhite"
                    url="#authModal"
                    icon="fa-solid fa-user"
                  />
                </div>
              </li>
            </ul>
          </div>
        </div>
      </nav>
    </div>
  );
}
