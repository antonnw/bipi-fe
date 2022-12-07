

export function PopNotification(props) {
//   const { article } = props;
  return (
    <div className="row ">
      <div className="col-2">
            <img
              src="https://source.unsplash.com/400x300?article"
              alt={props.title ?? "article"}
              style={{ width:"40px", height: "40px", borderRadius: "50%" }}
            />
            
          </div>
        <div className="col">
          
            <p className="lh-base"><b>{props.author} -{" "}</b>
              <span className="fw-light">{props.activity}</span> <br />
              {props.content}<br />
            <small>{props.time}</small>
            </p>
            
          </div>
        </div>

  );
}
