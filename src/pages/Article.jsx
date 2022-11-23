/* eslint-disable jsx-a11y/anchor-is-valid */
import { Comment } from "../components";
import "./style.css";

export function Article() {
  return (
    <article
      className="article d-flex flex-column"
      style={{ marginTop: "6.5rem", gap: "4.5rem" }}
    >
      <div className="d-flex flex-column gap-5">
        <p
          className="text-center"
          style={{ fontSize: "16px", color: "#8D8D8D" }}
        >
          Home / Indonesia / 10 Best Places to Visit in Indonesia/ Bali has been
          recognized as one of the most popular destinations in the world
        </p>
        <h1 className="text-center font-bolder" style={{ fontSize: "48px" }}>
          The 2 Best Things to Do in Tokyo
        </h1>

        <img
          src="https://source.unsplash.com/920x360?landscape"
          alt="banner"
          className="img-fluid"
        />
      </div>
      <div
        className="container d-flex flex-column gap-5 pt-4"
        style={{ borderTop: "2px solid black" }}
      >
        <section className="profile d-flex flex-sm-column flex-md-row justify-content-between gap-3">
          <div className="d-flex align-items-center gap-3">
            <img
              src="https://source.unsplash.com/300x300?person"
              style={{ width: "80px" }}
              className="rounded-circle"
              alt={"props.author"}
            />
            <div>
              <p>
                <span className="fw-bolder" style={{ fontSize: "24px" }}>
                  {"MIKA MATIKAINEN"}
                </span>
                <br />
                <span style={{ fontSize: "18px", color: "gray" }}>
                  {"Bipi Staff Writter"}
                </span>
                <br />
                <span style={{ fontSize: "16px", fontWeight: "400" }}>
                  Apr 15, 2020 - 4 min read
                </span>
              </p>
            </div>
          </div>
          <div className="d-flex align-items-center">
            <p>110 Likes</p>
            <div className="ml-2 border p-2 px-3" style={{ color: "#5A5A5A" }}>
              <i className="fa fa-heart fa-xl"></i>
            </div>
            <div className="border p-2 px-3" style={{ color: "#5A5A5A" }}>
              <i className="fa fa-bookmark fa-xl"></i>
            </div>
            <div className="border p-2 px-3" style={{ color: "#5A5A5A" }}>
              <i className="fa fa-share fa-xl"></i>
            </div>
          </div>
        </section>
        <section className="main-article">
          <p
            style={{ fontSize: "20px", fontWeight: "400", lineHeight: "36px" }}
          >
            Lorem ipsum dolor sit amet consectetur, adipisicing elit. Cupiditate
            nobis delectus commodi atque, et eveniet quae iste reprehenderit
            adipisci asperiores, consequatur laboriosam corrupti explicabo
            molestias ad dignissimos numquam expedita placeat nesciunt, ducimus
            eius obcaecati harum vitae tempore! Amet, accusantium aliquid?
            Consequatur, quibusdam in! Dolor quia libero culpa corporis
            molestiae ipsum, perferendis commodi, nemo non atque at possimus
            tenetur repellendus praesentium? Quisquam earum laborum repellendus
            ipsum excepturi commodi quia itaque quos dicta, at sint perferendis,
            error unde est minus exercitationem nam ex veritatis recusandae
            mollitia quidem praesentium beatae. Cum adipisci ipsam obcaecati
            iure quaerat earum voluptas unde beatae cupiditate provident
            doloribus consectetur dolorem omnis nam, dolorum sit atque. Ex quod
            dolor deleniti voluptatum unde qui commodi. Dolor, facilis iste.
            Laudantium repellat rem in labore porro iure.
          </p>
          <p
            style={{ fontSize: "20px", fontWeight: "400", lineHeight: "36px" }}
          >
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Sint quod
            at voluptate reprehenderit cupiditate doloribus, ipsa pariatur quasi
            consectetur vero nihil maxime quas ad adipisci iusto beatae
            repudiandae! Aperiam dolorum maiores dolor non sint repellat, ipsum
            voluptate nam iste, quidem tempore sunt. Blanditiis nisi fugiat
            voluptate temporibus distinctio sequi libero, possimus soluta
            ducimus facere dolores enim minus laboriosam dolorum perspiciatis
            accusamus rerum harum nostrum atque doloremque, debitis voluptatum
            consectetur. Maxime distinctio iste minima voluptas obcaecati et
            dolore adipisci, illo, sunt cum suscipit consequuntur, doloremque
            amet ex delectus ut temporibus nihil provident maiores. Beatae
            laudantium voluptatem expedita nostrum. Accusamus at aperiam
            necessitatibus eius obcaecati, cumque enim voluptates reprehenderit
            repellat delectus in dolorem repudiandae distinctio quidem? In
            dolorem eaque sit provident error debitis dolores reiciendis magnam
            quidem!
          </p>
        </section>
        <section className="sub-article d-flex flex-column gap-4">
          {[{ title: "Tokyo Skytree" }, { title: "TeamLab Planets" }].map(
            (article, index) => (
              <div className="d-flex flex-column gap-2">
                <a
                  href="#"
                  className="text-black"
                  style={{
                    fontSize: "32px",
                    fontWeight: "700",
                    lineHeight: "160%",
                  }}
                >
                  {article.title}
                </a>
                <img
                  src="https://source.unsplash.com/1280x720?beach"
                  alt={article.title}
                  className="img-fluid rounded"
                />
                <p className="text-center">
                  Image caption centered this way and I’ll make this a bit
                  longer to indicate the amount of line-height.
                </p>
                <p
                  style={{
                    fontSize: "20px",
                    fontWeight: "400",
                    lineHeight: "36px",
                  }}
                >
                  Lorem ipsum dolor sit amet consectetur adipisicing elit.
                  Nobis, ab amet corrupti eaque officia quis sed, perferendis
                  labore itaque placeat aperiam? Consequuntur ex inventore,
                  libero et officiis, eius, totam veniam accusantium earum cum
                  magnam vel alias ad molestias! Vero accusamus at sit porro
                  atque illum itaque dignissimos, magnam non earum quaerat eum
                  eaque facilis quidem, placeat iure optio numquam architecto a
                  incidunt commodi praesentium illo? Hic, ex? Vero harum culpa
                  ipsum aspernatur omnis, ut nostrum. Sed rerum architecto iusto
                  similique possimus eos placeat ipsum ducimus voluptatum,
                  excepturi temporibus nemo sint consequuntur deserunt tempore
                  quam? Provident nesciunt architecto esse dicta nihil
                  consectetur magni quia itaque deleniti adipisci quis sit,
                  corrupti voluptate quo quam ex illum labore. Ducimus aliquid,
                  nemo earum harum eum tenetur animi dolore magni deleniti! Et
                  unde molestias consectetur, obcaecati sequi quam itaque minus
                  soluta mollitia dolor repellat quos non iure distinctio ullam
                  eveniet enim, delectus atque doloremque dignissimos
                  voluptatibus vitae vero neque in? Qui nostrum possimus illo
                  magni eum dolorum, minus corporis. Sed expedita, est
                  voluptatum quae quas iure inventore. Quisquam corrupti debitis
                  eaque ullam. Totam sit perferendis assumenda in nobis possimus
                  temporibus soluta corporis ipsam placeat obcaecati, ipsa
                  maiores porro? Architecto aliquid velit quia facere
                  dignissimos corrupti quo iure eum incidunt ex excepturi nam
                  odio in debitis explicabo placeat asperiores nisi illum
                  sapiente magni, accusantium totam ut unde quod! Sint quam
                  officia asperiores libero! Culpa dolores laudantium iusto,
                  ducimus ab, consequuntur maxime quaerat labore cupiditate
                  voluptas provident quasi repudiandae quisquam excepturi, quod
                  enim repellendus. Minima saepe praesentium quas sed
                  dignissimos placeat nobis illum repudiandae tempore quam
                  asperiores molestias expedita, deleniti iste sit. Repudiandae
                  beatae illum culpa itaque pariatur dolores tenetur nulla
                  excepturi vel quaerat, ratione eligendi error reiciendis
                  molestiae enim aliquam earum, modi, dicta corporis! Ad rerum
                  ex architecto beatae laborum accusamus quos. Neque nostrum
                  repudiandae dolor est rerum quam eligendi fugit inventore
                  temporibus quo voluptate nam possimus consequuntur animi
                  laudantium optio quidem omnis officia pariatur quasi,
                  accusamus suscipit obcaecati vero. Pariatur, qui, laborum
                  inventore provident doloremque distinctio placeat autem
                  quibusdam, cumque facilis quas consequuntur. Dignissimos ad
                  vero porro labore blanditiis! Deleniti molestias mollitia quam
                  quod officia?
                </p>
              </div>
            )
          )}
        </section>
        <div className="d-flex flex-wrap align-items-center gap-2">
          <p>Tags :</p>
          <button className="btn btn-outline-dark px-3">Beach</button>
          <button className="btn btn-outline-dark px-3">Culture</button>
        </div>
        <section
          className="author-desc py-4 px-1"
          style={{
            borderTop: "1px dashed black",
            borderBottom: "1px dashed black",
          }}
        >
          <div className="d-flex align-items-center gap-3">
            <img
              src="https://source.unsplash.com/300x300?person"
              style={{ width: "80px" }}
              className="rounded-circle"
              alt={"author"}
            />
            <p style={{ fontSize: "16px" }}>
              <span style={{ fontWeight: "700" }}>Mika Matikainen </span>
              <span style={{ fontWeight: "400" }}>
                is a traveler. Lorem ipsum dolor sit amet, consectetur
                adipiscing elit. Duis eu velit tempus erat egestas efficitur. In
                hac habitasse platea dictumst. Fusce a nunc eget ligula suscipit
                finibus. Aenean pharetra quis lacus at viverra.
              </span>
            </p>
          </div>
        </section>
        <section
          id="commentsHeader"
          className="d-flex justify-content-between align-items-center gap-3"
        >
          <p style={{ fontSize: "20px", fontWeight: "700" }}>16 Comments</p>
          <div className="d-flex align-items-center gap-3">
            <p>Sort by</p>
          </div>
        </section>
        <section
          id="comments"
          className="mx-2 py-4"
          style={{
            borderTop: "1px dashed black",
            borderBottom: "1px dashed black",
          }}
        >
          <div className="d-flex gap-2 mb-2">
            <img
              src="https://source.unsplash.com/300x300?person"
              style={{ width: "80px", height: "80px" }}
              className="rounded-circle"
              alt={"author"}
            />
            <textarea
              name="comment"
              placeholder="Add a comment..."
              className="rounded w-100 p-1"
              style={{ minHeight: "124px" }}
            ></textarea>
          </div>
          <div className="d-flex justify-content-between align-self-end mb-4">
            <p></p>
            <button className="btn btn-dark py-1 px-4 shadow">Send</button>
          </div>
          <div id="commentsSection">
            <Comment />
            <div
              className="px-3"
              style={{ borderLeft: "1px black dashed", marginLeft: "6rem" }}
            >
              <Comment />
            </div>
            <Comment />
          </div>
        </section>

        <section>
          <h2 className="text-center font-bolder" style={{ fontSize: "48px" }}>
            What to read next
          </h2>

          <div className="d-flex flex-wrap justify-content-center gap-3">
            {[1, 1, 1, 1, 1, 1].map((item, index) => (
              <div className="card" style={{ width: "18rem" }}>
                <img
                  src="https://source.unsplash.com/700x700?landscape"
                  className="card-img-top rounded"
                  alt={item.title}
                />
                <div className="card-body">
                  <div
                    className="d-flex justify-content-between"
                    style={{ fontSize: "12px", fontWeight: "400" }}
                  >
                    <p>Craig Bator</p>
                    <p>4 min read</p>
                  </div>
                  <p className="card-text fw-bold">
                    What to wear in Italy: 8 key items to pack and foolproof
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </article>
  );
}
