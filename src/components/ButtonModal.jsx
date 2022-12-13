import styled from "styled-components";

const StyledButton = styled.button`
@import url("https://fonts.googleapis.com/css2?family=DM+Sans:wght@500&family=Kanit&family=Press+Start+2P&display=swap");
  font-size: 20px;
  width: 104px;
  border-radius:10px;
  padding-top:-5px;
  font-family: "DM Sans", sans-serif;
`;

export function ButtonModal(props) {
  return (
    <StyledButton  
    type="button" 
    className="btn btn-dark" 
    href={props.url} 
    data-bs-toggle="modal"
    > {props.text} </StyledButton>
  );
}
