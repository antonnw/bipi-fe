export function CardPoster(props) {
  return (
    <div className="card-poster">
      <div className="row justify-between-center">
        <div className="col">
          <div className="zoom-in" style={{ overflow: "hidden" }}>
            <img
              src="https://source.unsplash.com/546x280?discount"
              className="card-img-top"
              style={{
                height: "280px",
                borderRadius: "20px",
                transition: "all 1s ease",
              }}
              alt={"poster"}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
