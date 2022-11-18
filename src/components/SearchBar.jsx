import styled from "styled-components";

import search from "../assets/images/loupe.png";

const StyledSearchBar = styled.form`
  width: 100%;
  background-color: rgba(255, 254, 254, 0.2);
  display: flex;
  align-items: center;
  border-radius: 15px;
  padding: 5px 10px;
  border: 2px solid black;
  height: 55px;
  backdrop-filter: blur(4px) saturate(180%);

  > input {
    background: transparent;
    flex: 1;
    border: 0;
    outline: none;
    padding: 24px 20px;
    font-size: 20px;
    color: black;
  }

  ::placeholder {
    color: rgb(132, 148, 143);
  }
`;

const StyledButton = styled.button`
  border: 0;
  border-radius: 50%;
  width: 60px;
  height: 60px;
  background: transparent;
`;

export function SearchBar(props) {
  return (
    <div className="searh">
      <StyledSearchBar>
        <input
          type="text"
          name="search"
          placeholder="What do you looking for?..."
        />
        <StyledButton type="submit">
          <img src={search} style={{ width: "25px" }} alt="search" />
        </StyledButton>
      </StyledSearchBar>
    </div>
  );
}
