/* eslint-disable jsx-a11y/anchor-is-valid */
import { Link } from "react-router-dom";
import { ButtonModal,SearchBar, PopNotification } from "./";
import logo from "../assets/images/BipiLogoBlack.png";

export function Navbar(props) {
  // const [button,  setLogin] = React.useState(false);

  return (
    <div className="navbar">
      <nav className="navbar navbar-expand-lg navbar-light bg-light fixed-top shadow">
        <div className="container-fluid ps-5 pe-5">
          <Link to="/" >
          <a className="navbar-brand" href="/">
            <img src={logo} alt="" width="60px" />
          </a>
          </Link>
          
          <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarSupportedContent" aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation">
            <span className="navbar-toggler-icon"></span>
            <span className="navbar-toggler-icon"></span>
            <span className="navbar-toggler-icon"></span>
          </button>
          <div className="collapse navbar-collapse" id="navbarSupportedContent">
            <form className="me-auto mb-2 mb-lg-0">
              <SearchBar placeholder="Where do you travel?" />
            </form>

            <ul className="navbar-nav d-flex ">
              <li className="nav-item">
              <Link to="/articles" className="text-decoration-none" >
              <a className="nav-link active" aria-current="page" href="/articles">
                  <i className="fa-solid fa-pen-to-square pe-3"></i>
                  Experience
                </a>
              </Link>
                
              </li>
              <li className="nav-item">
              <Link to="/favorite" className="text-decoration-none" >
              <a className="nav-link">
                  <i className="fa-regular fa-heart pe-3 ps-lg-3"></i>
                  Favorite
                </a>
              </Link>
                
              </li>

              <li className="nav-item dropdown">
                <a className="nav-link dropdown-toggle" href="#" id="navbarDropdown" role="button" data-bs-toggle="dropdown" aria-expanded="false">
                  <span class="position-absolute top-3 start-0 p-auto ms-5 translate-middle badge rounded-pill bg-danger" style={{ height: "20px", width: "30px", fontSize: "12px" }}>
                    9<span class="visually-hidden">unread messages</span>
                  </span>
                  <i className="fa-regular fa-bell pe-3 ps-lg-3"></i>
                  Notification
                </a>
                <ul className="dropdown-menu" aria-labelledby="navbarDropdown" style={{ width: "350px", borderRadius:"5%" }}>
                <h3 className="pt-2 ps-3">Notification</h3>
                <hr />
                    
                      
                      {[1, 2, 3, 4].map((item, index) => (
                        <li><a class="dropdown-item" href="#"><PopNotification author="Tirta" activity="Comment on you post" content="'' Hey, That's good man, i want ... ''" time="Friday, 20 Sep 2022 2:30"/></a></li>
                ))}
                       
                      
                    
                    <hr />
                      <a class="dropdown-item fs-5" href="#" style={{ color: "blue" }}>
                        Show All
                      </a>
                </ul>
              </li>

              <li className="nav-item dropdown">
                {/* <ButtonModal url="#authModal" text="Sign In" /> */}
                <a className="nav-link dropdown-toggle pe-5" href="#" id="navbarDropdown" role="button" data-bs-toggle="dropdown" aria-expanded="false">
                  <img src="https://source.unsplash.com/1600x900/?beach" style={{ height: "40px", width: "40px", borderRadius: "25px" }} />
                  <p className="d-inline ms-3 d-lg-none text-decoration-none">Name</p>
                </a>
                <ul className="dropdown-menu" aria-labelledby="navbarDropdown">
                  <li>
                  <bold>
                    <a className="dropdown-item" href="#">
                      emersongeorge
                    </a>
                  </bold>
                    
                  </li>
                  <li>
                    <a className="dropdown-item" href="#">
                      Write Article
                    </a>
                  </li>
                  <li>
                    <a className="dropdown-item" href="#">
                      Articles
                    </a>
                  </li>
                  <li>
                    <a className="dropdown-item" href="#">
                      News
                    </a>
                  </li>
                  <li>
                    <a className="dropdown-item" href="#">
                      Statistic
                    </a>
                  </li>
                  <li>
                    <a className="dropdown-item" href="#">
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
                    <a className="dropdown-item" href="#">
                      Sign Out
                    </a>
                  </li>
                </ul>
              </li>
            </ul>
          </div>
        </div>
      </nav>
    </div>
  );
}
