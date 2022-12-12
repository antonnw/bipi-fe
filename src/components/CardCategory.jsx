export function CardCategory(props) {
  const { category } = props;
  return (
    <a
      href="#"
      className="card text-bg-dark"
      style={{ height: "10rem", width: "9.7rem" }}
    >
      <img
        src="https://source.unsplash.com/400x300?galaxy"
        className="card-img"
        alt={props.name}
      />
      <div className="card-img-overlay text-center">
        <h5 className="card-title py-5">{category.name}</h5>
      </div>
    </a>
  );
}
