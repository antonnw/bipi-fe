/* eslint-disable jsx-a11y/anchor-is-valid */
import { Link } from "react-router-dom";
import { ButtonModal } from "./ButtonModal";
import { SearchBar } from "./SearchBar";
import logo from "../assets/images/BipiLogoBlack.png";
export function Navbar(props) {
  // const [button,  setLogin] = React.useState(false);
  return (
    <div className="navbar">
      <nav className="navbar navbar-expand-lg navbar-light bg-light fixed-top shadow">
        <div className="container-fluid ps-5 pe-5">
          <a className="navbar-brand" href="#">
            <img src={logo} alt="" width="60px" />
          </a>
          <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarSupportedContent" aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation">
            <span class="navbar-toggler-icon"></span>
            <span class="navbar-toggler-icon"></span>
            <span class="navbar-toggler-icon"></span>
          </button>
          <div class="collapse navbar-collapse" id="navbarSupportedContent">
            <form className="me-auto mb-2 mb-lg-0">
              <SearchBar placeholder="Where do you travel?" />
            </form>

            <ul className="navbar-nav d-flex ">
              <li className="nav-item">
                <a className="nav-link active" aria-current="page" href="#">
                  <i className="fa-solid fa-pen-to-square pe-3"></i>
                  Experience
                </a>
              </li>
              <li className="nav-item">
                <a className="nav-link" href="#">
                  <i className="fa-regular fa-heart pe-3 ps-lg-3"></i>
                  Favorite
                </a>
              </li>
              <li className="nav-item">
                <a className="nav-link" href="#">
                  <i className="fa-regular fa-bell pe-3 ps-lg-3"></i>
                  Notification
                </a>
              </li>
              <li className="nav-item ">
                {/* <ButtonModal url="#authModal" text="Sign In" /> */}
                <a className="nav-link ps-lg-3" href="#">
                  <img src="https://source.unsplash.com/400x400?people" style={{ height: "40px", width: "40px", borderRadius: "25px" }} />
                  <p className="d-inline ms-3 d-lg-none text-decoration-none">Name</p>
                </a>
              </li>
            </ul>
          </div>
        </div>
      </nav>
    </div>
  );
}
