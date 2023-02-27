export function CardCategory(props) {
  const { category } = props;
  return (
    <button href="#" className="card text-bg-dark rounded" style={{ width: "8rem" }}>
      <img src="https://source.unsplash.com/400x400?galaxy" className="card-img rounded" alt={props.name} />
      <div className="card-img-overlay text-center" style={{ textDecoration: "none", color: "white", paddingBottom: "30px" }}>
        <h5 className="card-title py-5">{category.name}</h5>
      </div>
    </button>
  );
}
