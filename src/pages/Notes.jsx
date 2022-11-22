import { Link } from "react-router-dom";

import { CircleButton } from "../components/button/CircleButton";
import { SearchBar } from "../components/search-bar/SearchBar";
import { Label } from "../components/label/Label";
import { CardHotel } from "../components/card-hotel/CardHotel";
import { CardPoster } from "../components/card-poster/CardPoster";
import { CardSlider } from "../components/card-slider/CardSlider";
import { CardArticle } from "../components/card-article/CardArticle";
import { CardCity } from "../components/card-city/CardCity";
import { CardInterest } from "../components/card-interest/CardInterest";
import { CardInspiring } from "../components/card-inspiring/CardInspiring";
import logo from "../assets/images/BipiLogoBlack.png";
import "./style.css";

export function Notes() {
  return (
    <div className="article">
      {/* container */}
      <div className="container">
        {/* filter */}
        <div className="row d-flex justify-content-between mt-5 mb-3">
          <div className="col-lg-5 col-md-6">
            <div className="btn-group dropend mt-2 mb-3">
              <button
                type="button"
                className="btn btn-light dropdown-toggle fs-5"
                data-bs-toggle="dropdown"
                aria-expanded="false"
              >
                <b>Browsing By Topics</b>
              </button>
              <ul className="dropdown-menu">
                <li>
                  <a className="dropdown-item" href="#">
                    Fun Facts
                  </a>
                </li>
                <li>
                  <a className="dropdown-item" href="#">
                    Info
                  </a>
                </li>
                <li>
                  <a className="dropdown-item" href="#">
                    News
                  </a>
                </li>
                <li>
                  <a className="dropdown-item" href="#">
                    Education
                  </a>
                </li>
                <li>
                  <a className="dropdown-item" href="#">
                    Forum
                  </a>
                </li>
              </ul>
            </div>
          </div>
          <div className="col-lg-4 col-md-5">
            <SearchBar />
          </div>
        </div>

        {/* poster */}
        <section id="msin-post">
          <div className="header-post">
            <div className="row">
              <div className="col-lg-12">
                <CardPoster size="post" />
              </div>
            </div>
          </div>
        </section>

        {/* filter country & interest */}
        <div className="fiter-interest">
          <div className="row country mt-4">
            <div className="col col-lg-3 col-md-12">
              <h5 className="mb-4 font-weight-bold">Browse Country</h5>
              <p>
                <a href="#">Singapore</a>
              </p>
              <p>
                <a href="#">Malaysia</a>
              </p>
              <p>
                <a href="#">Thailand</a>
              </p>
              <p>
                <a href="#">South Korea</a>
              </p>
              <p>
                <a href="#">Hong Kong</a>
              </p>
              <p>
                <a href="#">Macau</a>
              </p>
              <p>
                <a href="#">Japan</a>
              </p>
              <p>
                <a href="#">China</a>
              </p>
            </div>
            <div className="col col-lg-9 col-md-12">
              <h5 className="mb-4 font-weight-bold">Browse by interest</h5>
              <div className="row">
                <div className="col-lg-2">
                  <CardInterest title="heritage" />
                </div>
                <div className="col-lg-2">
                  <CardInterest title="Festival" />
                </div>
                <div className="col-lg-2">
                  <CardInterest title="Tradition" />
                </div>
                <div className="col-lg-2">
                  <CardInterest title="History" />
                </div>
                <div className="col-lg-2">
                  <CardInterest title="hidden Gem" />
                </div>
                <div className="col-lg-2">
                  <CardInterest title="To Do List" />
                </div>
              </div>
            </div>
          </div>

          {/* top-browsing */}
          <section id="top-browsing">
            <div className="section-header pb-5 pt-5 text-center">
              <h2>Top Browsing</h2>
            </div>
            <div className="media-scroller ">
              <CardSlider />
              <CardSlider />
              <CardSlider />
              <CardSlider />
              <CardSlider />
              <CardSlider />
              <CardSlider />
              <CardSlider />
              <CardSlider />
              <CardSlider />
            </div>
          </section>

          {/* inspiring */}
          <section id="inspiring">
            <div className="section-header pb-5">
              <h3>Looking for some inspiring?</h3>
            </div>
            <div className="row">
              <div className="col-lg-4">
                <CardInspiring />
              </div>
              <div className="col-lg-4">
                <CardInspiring />
              </div>
              <div className="col-lg-4">
                <CardInspiring />
              </div>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
