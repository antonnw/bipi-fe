import styles from "./style.css";

export function CardCity(props) {
  return (
    <div class="card-city">
          <div class="card">
            <div class="inner">
              <img src="https://source.unsplash.com/400x300?night,island" class="card-img" alt="" />
            </div>
            <div class="card-img-overlay">
              <div class="card-body text-light text-center mt-5">
                <p class="card-title display-5 fw-normal">California</p>
                <p class="card-subtitle">18 Activity - 25 Cars - 7 Hotels - 15 Rentals - 15 Tours</p>
              </div>
            </div>
          </div>
        </div>
  );
}
