export function CardInterest(props) {
  const styles = {
    innerImage: { backgroundSize: "cover", borderRadius: "20px" },
    button: { fontSize: "14px", marginBottom: "30px" },
  };

  return (
    <div className="card-interest">
      <div className="interest justify-content-center">
        <div className="row inner">
          <img
            className="img-fluid"
            src="https://source.unsplash.com/100x150?traveler"
            style={styles.innerImage}
            alt={props.title}
          />
        </div>
        <div className="row m-1 mt-3">
          <button
            type="button"
            className="btn btn-outline-secondary"
            style={styles.button}
          >
            {props.title}
          </button>
        </div>
      </div>
    </div>
  );
}
