export const TopContributor = (props) => {
  return (
    <div className="d-flex align-items-center gap-3">
      <img
        src="https://source.unsplash.com/300x300?person"
        style={{ width: "80px" }}
        className="rounded-circle"
        alt={"props.name"}
      />
      <div>
        <p>
          <span className="fw-bolder">{"props.name"}</span>
          <br />
          {"props.countPosts"} Posts
        </p>
      </div>
    </div>
  );
};
