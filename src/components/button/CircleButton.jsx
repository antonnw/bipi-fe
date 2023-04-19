import styled from "styled-components";

const Button = styled.div`
  display: flex;
  margin-right: 18px;

  a {
    min-width: 42px;
    min-height: 42px;
    /* background: rgba(0, 0, 0, 0.1); */
    display: inline-flex;
    align-items: center;
    justify-content: center;
    line-height: 1;
    /* border: 1px solid black ; */
    box-shadow: 0px 3px 10px 3px rgba(0, 0, 0, 0.1);
  }
  a::before {
    content: "";
    width: 42px;
    height: 42px;
    position: absolute;
    border-radius: 50%;
    transform: scale(0);
    transition: 0.3s ease-in-out;
    box-shadow: none;
  }
  a:hover::before {
    transform: scale(1);
  }
  a i {
    width: 40%;
    z-index: 1;
    transition: 0.3s ease-in-out;
  }

  /* button white */
  a {
    border-radius: 50%;
    color: rgb(255, 255, 255);
    background-color: white;
  }
  a::before {
    background-color: rgb(255, 255, 255);
    border: 1px solid rgb(0, 0, 0);
  }

  a:hover {
    color: rgb(244, 244, 244);
  }
  a:hover {
    color: rgb(255, 255, 255);
  }

  /* button black */
  .bgblack a {
    border-radius: 50%;
    color: rgb(255, 255, 255);
    background-color: black;
  }
  .bgblack a::before {
    background-color: rgb(255, 255, 255);
  }

  .bgblack a:hover {
    color: rgb(255, 255, 255);
  }
  .bgblack a:hover {
    color: rgb(0, 0, 0);
  }

  @media (max-width: 570px) {
    .bgblack a {
      width: 100%;
      height: 42px;
      margin-top: 25px;
    }
     {
      padding-top: 12px;
    }
  }
`;

export function CircleButton(props) {
  const icons = props.icon;
  const color = "circle-button " + props.color;
  return (
    <Button className="circle-button bgwhite">
      <a href={props.url} data-bs-toggle="modal">
        <i className={icons}></i>
      </a>
    </Button>
  );
}
