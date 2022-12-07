import styled from "styled-components";

const card = styled.div`
    fontWeight: "400";
    fontSize: "16px";
    lineHeight: "24px";
    color: "#393939";
    marginBottom: "0";
`;

export function UserArticle(props) {
  return (
    <div id="user article">
     <div className="col-12">
              <h4>Recommended Article</h4>
              <div className="d-flex flex-column gap-3">
                {[1, 2].map((item, index) => (
                  <div key={index}>
                    <p
                      style={{
                        fontWeight: "400",
                        fontSize: "16px",
                        lineHeight: "24px",
                        color: "#393939",
                        marginBottom: "0",
                      }}
                    >
                      Craig Bator
                    </p>
                    <p
                      style={{
                        fontWeight: "700",
                        fontSize: "16px",
                        lineHeight: "21px",
                        color: "#393939",
                        marginBottom: "2px",
                      }}
                    >
                      Taste the World in One City: Cleveland
                    </p>
                    <p
                      style={{
                        fontWeight: "400",
                        fontSize: "12px",
                        lineHeight: "24px",
                        color: "rgba(57, 57, 57, 0.6)",
                      }}
                    >
                      4 min read
                    </p>
                  </div>
                ))}
                <a
                  href="#"
                  style={{
                    fontWeight: "500",
                    fontSize: "16px",
                    lineHeight: "21px",
                  }}
                >
                  See All
                </a>
              </div>
            </div>
    </div>
  );
}
