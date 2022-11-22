import styles from "./style.css";

export function CardCity(props) {
  return (
    <div className="card-city">
      <div className="card">
        <div className="inner">
          <img
            src="https://source.unsplash.com/400x300?night,island"
            className="card-img"
            alt=""
          />
        </div>
        <div className="card-img-overlay">
          <div className="card-body text-light text-center mt-5">
            <p className="card-title display-5 fw-normal">California</p>
            <p className="card-subtitle">
              18 Activity - 25 Cars - 7 Hotels - 15 Rentals - 15 Tours
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
