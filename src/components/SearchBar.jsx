import styled from "styled-components";

import search from "../assets/images/loupe.png";

const StyledSearchBar = styled.form`
  width: 100%;
  background-color: rgba(255, 254, 254, 0.2);
  display: flex;
  align-items: center;
  border-radius: 10px;
  padding: 5px 10px;
  border: 2px solid black;
  height: 40px;
  backdrop-filter: blur(4px) saturate(180%);

  > input {
    background: transparent;
    flex: 1;
    border: 0;
    outline: none;
    ${'' /* padding: 24px 20px; */}
    font-size: 16px;
    color: black;
  }

  ::placeholder {
    color: rgb(132, 148, 143);
  }
`;

const StyledButton = styled.button`
  border: 0;
  background: transparent;
`;

export function SearchBar(props) {
  return (
    <div className="mt-3 mt-lg-0">
      <StyledSearchBar>
        <input
          type="text"
          name="search"
          placeholder={props.placeholder}
        />
        <StyledButton type="submit">
          <img src={search} style={{ width: "20px", paddingBottom: "3px" }} alt="search" />
        </StyledButton>
      </StyledSearchBar>
    </div>
  );
}
