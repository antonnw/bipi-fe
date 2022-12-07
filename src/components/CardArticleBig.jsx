import styled from "styled-components";

const WishListContainer = styled.div`
  position: absolute;
  top: 5px;
  right: 5px;
`;

export function CardArticleBig(props) {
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
            Lorem ipsum dolor sit, amet consectetur adipisicing Lorem ipsum dolor sit, amet  elit. Necessitatibus autem, provident, a iusto nulla eius corporis dolor iure, ad blanditiis aut repellendus! Inventore eligendi quaerat rerum sint, quo suscipit voluptatibus.
          </p>
          <div className="d-flex justify-content-between" >
            <div>
              <p className="">
                {`props.author`} - <span className="fw-light">{"props.readTime"}</span>
              </p>
            </div>
            <div className="d-flex">
              <div className="ml-2 p-2 px-3" style={{ color: "#5A5A5A" }}>
                <i className="fa fa-heart fa-lg"></i>
              </div>
              <div className="p-2 px-3" style={{ color: "#5A5A5A" }}>
                <i className="fa fa-bookmark fa-lg"></i>
              </div>
              <div className="p-2 px-3" style={{ color: "#5A5A5A" }}>
                <i className="fa fa-share fa-lg"></i>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
