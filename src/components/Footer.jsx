import { CircleButton } from "./button/CircleButton";

export function Footer(props) {
  return (
    <div className="footer mb-0 pb-0">
      <footer id="footer" className="bg-dark text-light pt-5">
        <div className="container text-md-left">
          <div className="row text-md-left d-flex ">
            <div className="col-md-4 col-lg-4 col-xl-4 mt-3 me-5">
              <h1 className="mb-4 font-weight-bold">Bipi</h1>
              <p>Bipi is Lorem, ipsum dolor sit amet consectetur adipisicing elit. Itaque eos, iure cumque voluptatibus ipsum ad totam blanditiis repellat, magni excepturi minus</p>
              <div className="copyright mt-5  pb-5">
                &copy; Copyright <strong>Bipi</strong>. 2022
              </div>
              
            </div>
            <div className="col-md-3 col-lg-2 col-xl-2 mx-auto mt-3">
              <h5 className="mb-4 font-weight-bold">Explore</h5>
              <p>
                <a href="#" style={{ color: "white" }}>
                  Articles
                </a>
              </p>
              <p>
                <a href="#" style={{ color: "white" }}>
                  News
                </a>
              </p>
              <p>
                <a href="#" style={{ color: "white" }}>
                  Contributors
                </a>
              </p>
            </div>
            <div className="col-md-3 col-lg-2 col-xl-2 mx-auto mt-3">
              <h5 className="mb-4 font-weight-bold">Pages</h5>
              <p>
              <a href="#" style={{ color: "white", marginTop: "20px" }}>
                  Privacy policy
                </a>
              </p>
              <p>
              <a href="#" style={{ color: "white" }}>
                  Terms of service
                </a>
              </p>
            </div>

            <div className="col-md-3 col-lg-2 col-xl-2 mx-auto mt-3 mb-4">
              <h5 className="mb-4 font-weight-bold">Social</h5>
              <div className="d-flex">
                <CircleButton style={{ color: "#fffff" }} icon="fa-brands fa-instagram" />
                <CircleButton style={{ color: "#fffff" }} icon="fa-brands fa-tiktok" />
              </div>
              
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
