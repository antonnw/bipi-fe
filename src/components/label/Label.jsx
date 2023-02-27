import styled from "styled-components";

export function Label(props) {
  const Label = styled.div`
    @import url("https://fonts.googleapis.com/css2?family=DM+Sans:wght@500&family=Kanit&family=Press+Start+2P&display=swap");

    .label-link {
      font-family: "DM Sans", sans-serif;
      color: #565656;
      border-radius: 50px;
      text-decoration: none;
      padding: 2px 11px;
      text-transform: uppercase;
      left: -20px;
      font-size: 11px;
    }

    .circle {
      left: 11px;
    }
    .circle-green {
      background-color: var(--green);
    }

    .circle-red {
      background-color: var(--red);
    }

    .circle-blue {
      background-color: #0a28ae;
    }

    .circle-orange {
      background-color: var(--orange);
    }

    .label-link-green {
      background-color: rgba(47, 107, 56, 0.2);
      color: rgb(47, 107, 56);
    }

    .label-link-red {
      background-color: rgba(119, 28, 55, 0.2);
      color: rgb(119, 28, 55);
    }

    .label-link-blue {
      background-color: rgba(10, 40, 174, 0.2);
      color: rgb(10, 40, 174);
    }

    .label-link-orange {
      background-color: rgba(164, 92, 18, 0.2);
      color: rgb(164, 92, 18);
    }

    /* Extra small devices (phones, 600px and down) */
    @media only screen and (max-width: 600px) {
      .label-link {
      font-size: 9px;
    }

    .circle {
      left: 9px;
    }
    }

    /* Small devices (portrait tablets and large phones, 600px and up) */
    @media only screen and (min-width: 768px) {
      width: 270px;
      line-height: 5px;

      p.card-text {
        font-size: 16px;
      }
      .reading-time {
        font-size: 12px;
      }
      .card-title {
        font-size: 18px;
      }
    }

    /* Large devices (laptops/desktops, 992px and up) */
    @media only screen and (min-width: 992px) {
      width: 230px;
      p.card-text {
        font-size: 16px;
      }
      .reading-time {
        font-size: 13px;
      }
      .card-title {
        font-size: 20px;
      }
    }

    /* Extra large devices (large laptops and desktops, 1200px and up) */
    @media only screen and (min-width: 1200px) {
      width: 270px;
      p.card-body {
        font-size: 12px;
      }
    }
  `;

  const bgLabel = " position-relative ps-4 pt-1 pb-1 label-link " + props.label;
  const bgCircle = "position-absolute top-50 start-1 translate-middle p-1 pt-1 border rounded-circle circle " + props.circle;

  return (
    <Label className="label ps-3 mb-2">
      <a href="" className={bgLabel}>
        <span className={bgCircle}></span>
        {props.text}
      </a>
      {/* <button type="button" className="btn btn-primary position-relative ps-4 btn-label">
        <span className="position-absolute top-50 start-1 translate-middle p-1 bg-danger border rounded-circle label">
        </span>
          Profile
      </button> */}
    </Label>
  );
}
