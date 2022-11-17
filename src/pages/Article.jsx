import { Link } from "react-router-dom";

import { CircleButton } from "../components/button/CircleButton";
import { SearchBar } from "../components/search-bar/SearchBar";
import { Label } from "../components/label/Label";
import { CardHotel } from "../components/card-hotel/CardHotel";
import { CardPoster } from "../components/card-poster/CardPoster";
import { CardArticle } from "../components/card-article/CardArticle";
import { CardCity } from "../components/card-city/CardCity";
import logo from "../assets/images/BipiLogoBlack.png";
import "./style.css";

export function Home() {
  return (
    <div className="home">
      {/* banner start */}
      <section id="intro">
        <div className="jumbotron jumbotron-fluid">
          <div className="container">
            <h1 className="display-4">Find your next stay</h1>
            <p className="lead">
              Get the best princes on 2,000,000+ properties, worldwide
            </p>
          </div>
        </div>
      </section>
      {/* banner ends */}

      {/* container */}
      <div className="container">
        {/* link panel */}
        <div className="row justify-content-center">
          <div className="col-lg-11 info-panel">
            <div className="row text-center">
              <div className="col-lg pt-2">
                <a className="link-panel" href="#">
                  Culinary
                </a>
              </div>
              <div className="col-lg pt-2">
                <a className="link-panel" href="#">
                  Cultur
                </a>
              </div>
              <div className="col-lg pt-2">
                <a className="link-panel" href="#">
                  Landscap
                </a>
              </div>
              <div className="col-lg pt-2">
                <a className="link-panel" href="#">
                  Beach
                </a>
              </div>
              <div className="col-lg pt-2">
                <a className="link-panel" href="#">
                  Shopping
                </a>
              </div>
              <div className="col-lg pt-2">
                <a className="link-panel" href="#">
                  Park
                </a>
              </div>
              <div className="col-lg pt-2">
                <a className="link-panel" href="#">
                  Landmark
                </a>
              </div>
              <div className="col-lg pt-2">
                <a className="link-panel" href="#">
                  Cafe
                </a>
              </div>
              <div className="col-lg pt-0 circle-btn">
                <CircleButton color="bgblack" icon="fa-solid fa-search" />
              </div>
            </div>
          </div>
        </div>

        {/* poster */}
        <section id="poster">
          <div className="header-poster">
            <div className="row justify-content-center">
              <div className="col-lg-6">
                <CardPoster />
              </div>
              <div className="col-lg-6">
                <CardPoster />
              </div>
            </div>
          </div>
        </section>

        {/* city */}
        <section id="city-card">
          <div className="section-header text-center pb-5">
            <h2>Where do you want to go?</h2>
          </div>
          <div className="row">
            <div className="col-lg-4">
              <CardCity />
            </div>
            <div className="col-lg-4">
              <CardCity />
            </div>
            <div className="col-lg-4">
              <CardCity />
            </div>
            <div className="col-lg-4">
              <CardCity />
            </div>
            <div className="col-lg-4">
              <CardCity />
            </div>
            <div className="col-lg-4">
              <CardCity />
            </div>
          </div>
        </section>

        {/* article */}
        <section id="article">
          <div className="section-header pb-5 pt-5">
            <div className="row">
              <div className="col-lg-6 pb-3">
                <h2>Travel Recommendation</h2>
              </div>
              <div className="col-lg-6">
                <SearchBar />
              </div>
            </div>
          </div>
          <div className="row">
            <div className="col-lg-3">
              <CardArticle />
            </div>
            <div className="col-lg-3">
              <CardArticle />
            </div>
            <div className="col-lg-3">
              <CardArticle />
            </div>
            <div className="col-lg-3">
              <CardArticle />
            </div>
          </div>
        </section>

        {/* hotel */}
        <section id="hotel">
          <div className="section-header pb-5 text-center">
            <h2>Find inn to stay</h2>
            <div className="row justify-content-center">
              <div className="col-lg-8 pt-3 pb-4">
                <SearchBar />
              </div>
            </div>
          </div>
          <div className="row">
            <div className="col-lg-3">
              <CardHotel />
            </div>
            <div className="col-lg-3">
              <CardHotel />
            </div>
            <div className="col-lg-3">
              <CardHotel />
            </div>
            <div className="col-lg-3">
              <CardHotel />
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
