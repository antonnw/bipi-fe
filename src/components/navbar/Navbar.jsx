import { CircleButton } from "../button/CircleButton";
import logo from "../../assets/images/BipiLogoBlack.png";
import "./style.css";
import { Link } from "react-router-dom";

export function Navbar(props) {
  return (
    <div class="header">
      <nav class="navbar navbar-expand-lg navbar-light bgred bg-light">
        <div class="container-fluid pt-3 pb-3 ps-5 pe-5">
          <a class="navbar-brand" href="#">
            <img src={logo} alt="" width="60px" />
          </a>
          <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarSupportedContent" aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation">
            <span class="navbar-toggler-icon"></span>
            <span class="navbar-toggler-icon"></span>
            <span class="navbar-toggler-icon"></span>
          </button>
          <div class="collapse navbar-collapse justify-content-center" id="navbarSupportedContent">
            <ul class="navbar-nav ms-auto mb-2 mb-lg-0 ">
              <li class="nav-item pe-4">
                <Link to="/" className="nav-link active">
                  Home
                </Link>
              </li>
              <li class="nav-item pe-4">
                <Link to="/notes" className="nav-link">
                  Article
                </Link>
              </li>
              <li class="nav-item dropdown pe-4">
                <a class="nav-link dropdown-toggle" href="#" id="navbarDropdown" role="button" data-bs-toggle="dropdown" aria-expanded="false">
                  Country
                </a>
                <ul class="dropdown-menu" aria-labelledby="navbarDropdown">
                  <li>
                    <a class="dropdown-item" href="#">
                      Action
                    </a>
                  </li>
                  <li>
                    <a class="dropdown-item" href="#">
                      Another action
                    </a>
                  </li>
                  <li>
                    <hr class="dropdown-divider" />
                  </li>
                  <li>
                    <a class="dropdown-item" href="#">
                      Something else here
                    </a>
                  </li>
                </ul>
              </li>
              <li class="nav-item pe-4">
                <a class="nav-link " href="#" tabindex="-1" aria-disabled="true">
                  Interest
                </a>
              </li>
              <li class="nav-item pe-4">
                <a class="nav-link " href="#" tabindex="-1" aria-disabled="true">
                  Service
                </a>
              </li>
              <li class="nav-item">
                <a class="nav-link " href="#" tabindex="-1" aria-disabled="true">
                  Itinenary
                </a>
              </li>
            </ul>
            <ul class="navbar-nav ms-auto">
              <li>
                <div class="d-flex">
                  <CircleButton color="bgwhite" icon="fa-solid fa-cart-shopping" />
                  <CircleButton color="bgwhite" icon="fa-solid fa-user" />
                </div>
              </li>
            </ul>
          </div>
        </div>
      </nav>

      <div class="modal modal-login fade position-absolute top-50 start-50 translate-middle" id="exampleModal" tabindex="-1" aria-labelledby="exampleModalLabel" aria-hidden="true">
        <div class="modal-dialog">
          <div class="modal-content p-2">
            <div class="modal-header">
              <button type="button" class="btn-close ms-0" data-bs-dismiss="modal" aria-label="Close"></button>
              <div class="m-auto">
                <a class="me-4">Sign in</a>
                <a>Sign up</a>
              </div>
            </div>
            <div class="modal-body">
            <h6 class="mb-4">Sign in to your account</h6>
            <form>
              <div class="mb-2">
                <input type="email" placeholder="Email or Username" class="form-control" id="exampleInputEmail1" aria-describedby="emailHelp" />
              </div>
              <div class="mb-2">
                <input type="password" placeholder="Password" class="form-control" id="exampleInputPassword1" />
              </div>
              <div class="d-grid gap-2">
                <button type="submit" class="btn btn-primary rounded-pill">Log in</button>
              </div>
              <div class="mb-3 form-check">
              <div class="row">
                <div class="col">
                <input type="checkbox" class="form-check-input" id="exampleCheck1" />
                <label class="form-check-label" for="exampleCheck1">Remember me</label>                </div>
                <div class="col">
                <a class="text-black " href="#">Forget Password?</a>
                </div>
              </div>x``
                
              </div>
            </form>
            <div class="strike">
              <span>or sign in with me</span>
            </div>
              <div class="d-grid gap-2 mt-3">
                <button type="button" class="btn btn-outline-dark">
                <div class="row">
                  <div class="col-1">
                  <i class="fa-brands fa-facebook"></i> 
                  </div>
                  <div class="col-10">
                  Sign in with Facebook
                  </div>
                </div>
                </button>
                <button type="button" class="btn btn-outline-dark">
                <div class="row">
                  <div class="col-1">
                  <i class="fa-brands fa-google"></i>                   
                  </div>
                  <div class="col-10">
                  Sign in with Google
                  </div>
                </div>
                </button>
                <button type="button" class="btn btn-outline-dark">
                <div class="row">
                  <div class="col-1">
                  <i class="fa-brands fa-twitter"></i>                  
                  </div>
                  <div class="col-10">
                  Sign in with Twitter
                  </div>
                </div>
                               
                </button>
              </div>
            </div>
            <div class="modal-footer d-flex justify-content-center p-1">
            <div class="signup-section"><a href="#a" class="text-info">Create an account</a>.</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
