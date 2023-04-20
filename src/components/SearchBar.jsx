import styled from "styled-components";
import { useState } from "react";
import searchIcon from "../assets/images/loupe.svg";
import { useNavigate } from "react-router-dom";

const StyledSearchBar = styled.form`
  width: 100%;
  background-color: rgba(255, 254, 254, 0.2);
  display: flex;
  align-items: center;
  border-radius: 10px;
  padding: 5px 10px;
  border: 1.5px solid black;
  height: 35px;
  backdrop-filter: blur(4px) saturate(180%);
  position: relative;

  > input {
    background: transparent;
    flex: 1;
    border: 0;
    outline: none;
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
  position: absolute;
  right: 0;
`;

export function SearchBar(props) {
  // const [searchParams] = useSearchParams();
  const [search, setSearch] = useState();

  const [updated, setUpdated] = useState("");
  const navigate = useNavigate();

  const handleChange = (event) => {
    setSearch(event.target.value);
  };

  const handleKeyDown = (event) => {
    if (event.key === "Enter") {
      // 👇 Get input value
      setUpdated(search);
      {
        props.page === "article" && navigate("/article-list?search=" + search);
      }
      {
        props.page === "news" && navigate("/news-list?search=" + search);
      }
    }
  };

  // console.log(props)
  if (search === undefined && props.search) {
    setSearch(props.search);
  }

  return (
    <div className="mt-3 mt-lg-0">
      <StyledSearchBar>
        <input type="text" placeholder="Search Articles" id="search" name="search" value={search} onChange={handleChange} onKeyDown={handleKeyDown} />
        <StyledButton type="submit">
          <img src={searchIcon} style={{ width: "20px", paddingBottom: "3px" }} alt="search" />
        </StyledButton>
      </StyledSearchBar>
    </div>
  );
}
