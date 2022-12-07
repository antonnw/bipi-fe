import styled from "styled-components";

import { Wishlist } from "./card-hotel/Wishlist";
import { Label } from "./label/Label";

const WishListContainer = styled.div`
  position: absolute;
  top: 5px;
  right: 5px;
`;

export function CardArticleDescTop(props) {
  const { article } = props;

  return (
    <div className="row ">
      <div className="col">
        <div className="card" style={{ boxShadow: "none" }}>
          <div className="card-body">
            <Label circle={"circle-orange"} text={article.category.name} />
            <h5 className="card-title" style={{ fontSize: "18px" }}>
            {article.title ?? "tidak ada"} 
            </h5>
          </div>
          <div className="inner" style={{ position: "relative" }}>
            <img
              src="https://source.unsplash.com/400x300?garden"
              className="card-img-top"
              alt={"props.title"}
            />
            <WishListContainer className="rounded-circle">
              <Wishlist />
            </WishListContainer>
          </div>
        </div>
      </div>
    </div>
  );
}
