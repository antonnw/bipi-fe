import styles from "./style.css";
import { CircleButton } from "../button/CircleButton";

export function Footer(props) {
  return (
    <div className="footer">
      <footer id="footer" className="bg-light pt-5">
        <div className="container text-md-left">
          <div className="row text-md-left">
            <div className="col-md-3 col-lg-2 col-xl-2 mx-auto mt-3">
              <h5 className="mb-4 font-weight-bold">Support</h5>
              <p>
                <a href="#">Help Center</a>
              </p>
              <p>
                <a href="#">Our COVID-19 Response</a>
              </p>
              <p>
                <a href="#">Cancellation option</a>
              </p>
              <p>
                <a href="#">Safety Information</a>
              </p>
            </div>
            <div className="col-md-3 col-lg-2 col-xl-2 mx-auto mt-3">
              <h5 className="mb-4 font-weight-bold">Company</h5>
              <p>
                <a href="#">About Us</a>
              </p>
              <p>
                <a href="#">Community Blog</a>
              </p>
              <p>
                <a href="#">Careers</a>
              </p>
              <p>
                <a href="#">Privacy policy</a>
              </p>
              <p>
                <a href="#">Terms of service</a>
              </p>
            </div>
            <div className="col-md-3 col-lg-2 col-xl-2 mx-auto mt-3">
              <h5 className="mb-4 font-weight-bold">Contact</h5>
              <p>
                <a href="#">Partnership</a>
              </p>
              <p>
                <a href="#">FAQ</a>
              </p>
              <p>
                <a href="#">Get in touch</a>
              </p>
            </div>
            <div className="col-md-3 col-lg-2 col-xl-2 mx-auto mt-3">
              <h5 className="mb-4 font-weight-bold">Social</h5>
              <div className="d-flex">
                <CircleButton color="bgwhite" icon="fa-brands fa-youtube" />
                <CircleButton color="bgwhite" icon="fa-brands fa-instagram" />
                <CircleButton color="bgwhite" icon="fa-brands fa-twitter" />
                <CircleButton color="bgwhite" icon="fa-brands fa-facebook" />
              </div>
            </div>
            <div className="copyright pb-4 pt-5">
              &copy; Copyright <strong>Bipi</strong>. 2022
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
