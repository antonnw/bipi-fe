import styles from "./style.css";
import search from "../../assets/images/loupe.png";

export function SearchBar(props) {
  return (
    <div className="searh">
      <form className="search-bar">
        <input
          type="text"
          name="search"
          placeholder="What do you looking for?..."
        />
        <button type="submit">
          <img src={search} />
        </button>
      </form>
    </div>
  );
}
