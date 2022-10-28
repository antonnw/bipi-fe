import { Link } from "react-router-dom";
import { Navbar } from "../components/navbar/Navbar";
import { Footer } from "../components/footer/Footer";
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
      {/*navbar start*/}
      <Navbar />
      {/* navbar ends */}

      {/* banner start */}
      <section id="intro">
        <div class="jumbotron jumbotron-fluid">
          <div class="container">
            <h1 class="display-4">Find your next stay</h1>
            <p class="lead">Get the best princes on 2,000,000+ properties, worldwide</p>
          </div>
        </div>
      </section>
      {/* banner ends */}

      {/* container */}
      <div class="container">
        {/* link panel */}
        <div class="row justify-content-center">
          <div class="col-lg-11 info-panel">
            <div class="row text-center">
              <div class="col-lg pt-2">
                <a class="link-panel" href="#">
                  Culinary
                </a>
              </div>
              <div class="col-lg pt-2">
                <a class="link-panel" href="#">
                  Cultur
                </a>
              </div>
              <div class="col-lg pt-2">
                <a class="link-panel" href="#">
                  Landscap
                </a>
              </div>
              <div class="col-lg pt-2">
                <a class="link-panel" href="#">
                  Beach
                </a>
              </div>
              <div class="col-lg pt-2">
                <a class="link-panel" href="#">
                  Shopping
                </a>
              </div>
              <div class="col-lg pt-2">
                <a class="link-panel" href="#">
                  Park
                </a>
              </div>
              <div class="col-lg pt-2">
                <a class="link-panel" href="#">
                  Landmark
                </a>
              </div>
              <div class="col-lg pt-2">
                <a class="link-panel" href="#">
                  Cafe
                </a>
              </div>
              <div class="col-lg pt-0 circle-btn">
                <CircleButton color="bgblack" icon="fa-solid fa-search" />
              </div>
            </div>
          </div>
        </div>

        {/* poster */}
        <section id="poster">
          <div class="header-poster">
            <div class="row justify-content-center">
              <div class="col-lg-6">
                <CardPoster />
              </div>
              <div class="col-lg-6">
                <CardPoster />
              </div>
            </div>
          </div>
        </section>

        {/* city */}
        <section id="city-card">
          <div class="section-header text-center pb-5">
            <h2>Where do you want to go?</h2>
          </div>
          <div class="row">
            <div class="col-lg-4">
              <CardCity />
            </div>
            <div class="col-lg-4">
              <CardCity />
            </div>
            <div class="col-lg-4">
              <CardCity />
            </div>
            <div class="col-lg-4">
              <CardCity />
            </div>
            <div class="col-lg-4">
              <CardCity />
            </div>
            <div class="col-lg-4">
              <CardCity />
            </div>
          </div>
        </section>

        {/* article */}
        <section id="article">
          <div class="section-header pb-5 pt-5">
            <div class="row">
              <div class="col-lg-6 pb-3">
                <h2>Travel Recommendation</h2>
              </div>
              <div class="col-lg-6">
                <SearchBar />
              </div>
            </div>
          </div>
          <div class="row">
            <div class="col-lg-3">
              <CardArticle />
            </div>
            <div class="col-lg-3">
              <CardArticle />
            </div>
            <div class="col-lg-3">
              <CardArticle />
            </div>
            <div class="col-lg-3">
              <CardArticle />
            </div>
          </div>
        </section>

        {/* hotel */}
        <section id="hotel">
          <div class="section-header pb-5 text-center">
            <h2>Find inn to stay</h2>
            <div class="row justify-content-center">
              <div class="col-lg-8 pt-3 pb-4">
                <SearchBar />
              </div>
            </div>
          </div>
          <div class="row">
            <div class="col-lg-3">
              <CardHotel />
            </div>
            <div class="col-lg-3">
              <CardHotel />
            </div>
            <div class="col-lg-3">
              <CardHotel />
            </div>
            <div class="col-lg-3">
              <CardHotel />
            </div>
          </div>
        </section>
      </div>
      

      {/* footer */}
      <Footer />
    </div>
  );
}
