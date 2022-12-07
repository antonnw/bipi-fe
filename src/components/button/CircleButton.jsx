import "./style.css";

export function CircleButton(props) {
  const icons = props.icon;
  const color = "circle-button " + props.color;
  return (
    <div className="circle-button bgwhite" >
      <a href={props.url} data-bs-toggle="modal">
        <i className={icons}></i>
      </a>
    </div>
  );
}
