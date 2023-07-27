
import { Metadata, RecommendedArticles, RecommendedBuddies, RecommendedTopics,  CardArticleHorizontal,  SearchBar } from "../components";
import * as articlesData from "../data/articles";
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

import "./style.css";
import ReactPaginate from "react-paginate";

export function ArticleList() {
  const navigate = useNavigate();
  const queryParameters = new URLSearchParams(window.location.search);

  const [articles, setArticles] = useState([]);
  const [orderBy, setOrderBy] = useState('Newest');
  const [search, setSearch] = useState(queryParameters.get("search"));
  const [byTag, setByTag] = useState(queryParameters.get("byTag"));
  

  useEffect(() => {
    const getArticles = async () => {
      let queryParam;
      if (search !== null && byTag === null) {
        queryParam = "?search=" + search + "&limit=50";
      }
      if (orderBy === "Newest" && byTag !== null) {
        queryParam = "?limit=50&tag=" + byTag + "&orderBy=Newest";
      }
      if (orderBy === "Best" && byTag !== null) {
        queryParam = "?tag=" + byTag + "&orderBy=likes&order=desc&limit=10";
      }
      if (orderBy === "Popular" && byTag !== null) {
        queryParam = "?tag=" + byTag + "&orderBy=views&order=desc&limit=10";
      }
      const res = await articlesData.getArticles(queryParam);

      if (res.code !== 200) {
        return setArticles(() => []);
      }

      console.log({res})
      setArticles(() => res.data);
       // console.log(byTag);
       // console.log({ res });
    };

    getArticles();
  }, [orderBy, byTag, search]);

  const [pageNumber, setPageNumber] = useState(0);
  const [tagName, setTagName] = useState(byTag);
  const usersPerPage = 10;
  const pageVisited = pageNumber * usersPerPage;

  const displayUser = articles?.slice(pageVisited, pageVisited + usersPerPage).map((article, index) => <CardArticleHorizontal key={article.id} article={article} type="article-list" />);

  const pageCount = Math.ceil(articles?.length / usersPerPage);
  const changePage = ({ selected }) => {
    setPageNumber(selected);
  };

  return (
    <div className="news">
      <Metadata page={window.location.href} />
      <div className="container">
        <div className="row justify-content-between mt-5 pt-5">
          <div className="col-sm-12 col-md-7 pb-4 pt-3">
            {search !== null && <SearchBar placeholder="search" search={search} />}
            <h2 className="d-none">{search}</h2>
            {byTag !== null && (
              <div className="d-flex  " style={{ borderBottom: "1px grey solid" }}>
                {byTag !== null ? <h1 className="text-capitalize">{byTag !== null ? byTag : ""}</h1> : <h1 className="pb-4">Search</h1>}

                <div className="dropdown ms-auto p-2 pt-4">
                  <select
                    className="border-none w-100"
                    onChange={function (event) {
                      setOrderBy(event.target.value);
                      setTagName(event.target.value);
                      // if (byTag !== null) {

                      //   setTimeout(() => {
                      //     // navigate("/article-list?orderBy=" + event.target.value + "&byTag=" + { tagName });
                      //   }, 1000);
                      // }
                      // // if (byTag === null) {
                      // //   // navigate("/article-list?orderBy=" + event.target.value + "&byTag=");
                      // // }
                      // // window.location.reload(false);
                    }}
                    value={orderBy}
                  >
                    {["Newest", "Popular", "Best"].map((order, index) => (
                      <option key={index} value={order}>
                        {order}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
            )}

            <div className="flex flex-column gap-4 mt-4">{articles?.length ? displayUser : "Your search did not matchany articles"}</div>
            {articles?.length && (
              <ReactPaginate
                breakLabel="..."
                nextLabel={">"}
                onPageChange={changePage}
                pageRangeDisplayed={3}
                pageCount={pageCount}
                previousLabel={"<"}
                renderOnZeroPageCount={null}
                containerClassName={"paginationBttns"}
                pageLinkClassName="pagee-num"
                previousLinkClassName={"previousBttn"}
                nextLinkClassName={"nextBttn"}
                disabledClassName={"paginationDisabled"}
                activeClassName={"paginationActive"}
              />
            )}
          </div>
          <div className="d-sm-none d-md-block col-md-4 ">
            <RecommendedTopics />
            <RecommendedArticles />
            <RecommendedBuddies context="Recommended Buddies" />
          </div>
        </div>
      </div>
    </div>
  );
}
