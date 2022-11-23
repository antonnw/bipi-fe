import styled from "styled-components";

const WishListContainer = styled.div`
  position: absolute;
  top: 5px;
  right: 5px;
`;

export function CardPost(props) {
  return (
    <div id="popular-articles">
      {/* big content */}
      <div className="card border-none" style={{ boxShadow: "none" }}>
      <h5 className="card-title">{"props.title"}</h5>
        <div
          style={{
            overflow: "hidden",
            borderRadius: "3%",
          }}
        >
          <img src="https://source.unsplash.com/400x300?article" className="card-img-top" alt={"article"} />
          <div
            style={{
              backgroundColor: "orange",
              color: "white",
              position: "absolute",
              top: "10px",
            }}
          ></div>
        </div>
        <div className="card-body pe-0">
          <p className="card-text">
            {`props.author`} - <span className="fw-light">{"props.createdAt"}</span>
          </p>
          <p className="card-text">
            Lorem ipsum dolor sit, amet consectetur adipisicing elit. Necessitatibus autem, provident, a iusto nulla eius corporis dolor iure, ad blanditiis aut repellendus! Inventore eligendi quaerat rerum sint, quo suscipit voluptatibus.
          </p>{" "}
          <br />
          
        </div>
      </div>
    </div>
  );
}
