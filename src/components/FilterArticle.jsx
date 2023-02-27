import globe from "../assets/images/globe.svg";
import map from "../assets/images/map.svg";

export function FilterArticle() {
  return (
    <div className="col-lg-6 info-panel">
      <div className="row">
        <div className="col-md  p-3 d-flex align-items-center gap-3 w-100 border-end">
          <img src={globe} alt="globe" />
          <div className="w-100">
            <span>Country</span>
            <select className="border-none w-100">
              <option value="Indonesia">Indonesia</option>
              <option value="Jrpang">Jepang</option>
              <option value="2">Two</option>
              <option value="3">Three</option>
              <option value="4">Four</option>
            </select>
          </div>
        </div>
        <div className="col-md p-3 d-flex align-items-center gap-3 w-100">
          <img src={map} alt="map" />
          <div className="w-100">
            <span>City</span>
            <select className="border-none w-100">
              <option value="Denpasar">Denpasar</option>
              <option value="Jakarta">Jakarta</option>
              <option value="sSurabaya">Surabaya</option>
              <option value="yogyakarta">Yogyakarta</option>
            </select>
          </div>
        </div>
        <div className="col-md p-3 w-100 d-flex align-items-center">
          <button
            className="btn btn-dark w-100"
            style={{
              filter: `drop-shadow(0px 4px 4px rgba(0, 0, 0, 0.25))`,
            }}
          >
            Search
          </button>
        </div>
      </div>
    </div>
  );
}
