import "./style.css";

export function CircleButton(props) {
  const icons = props.icon;
  const color = "circle-button " + props.color;
  return (
    <div class={color}>
      <a href="#exampleModal" data-bs-toggle="modal">
        <i class={icons}></i>
      </a>
    </div>
  );
}
