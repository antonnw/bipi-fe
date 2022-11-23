export function Comment(props) {
  return (
    <div className="d-flex gap-3">
      <img
        src="https://source.unsplash.com/300x300?person"
        style={{ width: "80px", height: "80px" }}
        className="rounded-circle"
        alt={"props.name"}
      />
      <div>
        <a
          href="#"
          className="text-decoration-none"
          style={{ fontSize: "16px", fontWeight: "700" }}
        >
          Courtney Henry
        </a>
        <p
          style={{
            marginBottom: "2px",
            fontSize: "16px",
            fontWeight: "400",
          }}
        >
          Ultricies ultricies interdum dolor sodales. Vitae feugiat vitae vitae
          quis id consectetur. Aenean urna, lectus enim suscipit eget. Tristique
          bibendum nibh enim dui.
        </p>
        <div className="d-flex gap-2">
          <a
            href=""
            className="text-decoration-none"
            style={{ fontSize: "12px", fontWeight: "400" }}
          >
            Like
          </a>
          <a
            href=""
            className="text-decoration-none"
            style={{ fontSize: "12px", fontWeight: "400" }}
          >
            Reply
          </a>
          <p
            className="text-decoration-none"
            style={{
              fontSize: "12px",
              fontWeight: "400",
              color: "#90949C",
            }}
          >
            20h
          </p>
        </div>
      </div>
    </div>
  );
}
