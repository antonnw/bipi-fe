import styled from "styled-components";

import { Wishlist } from "./card-hotel/Wishlist";

const CityName = styled.p`
  color: white;
  margin-top: -70px;
  font-size: 20px;
  text-align: center;
`;

export function CardInspiring(props) {
  return (
    <div className="card-inspiring">
      <div className="row ">
        <div className="col">
          <div
            className="card none-shadow"
            style={{ boxShadow: "0px 0px 0px 0px rgba(0, 0, 0, 0)" }}
          >
            <div className="inner">
              <img
                src="https://source.unsplash.com/random/400x300?architecture"
                className="card-img"
                alt=""
              />
            </div>
            <Wishlist />
            <div className="city-name">
              <CityName>Seoul Tower</CityName>
            </div>
            <div className="card-body">
              <h5 className="card-title text-center">466 people love this</h5>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
