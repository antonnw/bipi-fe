/* eslint-disable jsx-a11y/anchor-is-valid */
import { useState, useEffect } from "react";
import { CardUserPosts, RecommendedArticles, RecommendedBuddies, RecommendedTopics } from "../components";
import "./style.css";
import axios from "axios";
import swal from 'sweetalert';


export function UserPosts() {
  const [articles, setArticles] = useState([]);

  const token = JSON.parse(localStorage.getItem("tokens")).data.access_token;

  useEffect(() => {
    async function fetchData() {
      axios.defaults.headers.common["Authorization"] = `Bearer ${token}`;
      // You can await here
      const response = await axios.get("http://localhost:3000/users/account/articles").then((response) => setArticles(response.data));
      return response;
    }
    fetchData();
  }, [token]);
  console.log(articles.data);
  const published = articles.data?.articles.published?.length;
  const draft = articles.data?.articles.draft?.length;
  const review = articles.data?.articles.review?.length;
  const comments = articles.data?.comments.length;
  const [activeCategory, setActiveCategory] = useState();
  // articles.data? setActiveCategory("coba"): setActiveCategory("males")
  // setActiveCategory("Published (" + published + ")");
  if (activeCategory === undefined) {
    setTimeout(() => {
      setActiveCategory("Published (" + published + ")");
    }, 1000);
  }

  const deleteArticle = async (articleId) => {
    axios.defaults.headers.common["Authorization"] = `Bearer ${token}`;
    swal({
      title: "Are you sure?",
      text: "Once deleted, you will not be able to recover this article!",
      icon: "warning",
      buttons: true,
      dangerMode: true,
    })
    .then((willDelete) => {
      if (willDelete) {
        axios
        .delete(`http://localhost:3000/articles/${articleId}`, {})
        .then(() => {
          swal("Poof! Your article has been deleted!", {
            icon: "success",
          });
          window.location.reload()
        })
        .catch((error) => {
          console.log(error.response?.data);
        });
        
      } else {
        swal("Your article is safe!");
      }
    });
         
    
  };

//   const params = useParams();
//   const [articleEdit, setArticleEdit] = useState()
// useEffect(async () => {
//   const queryParam = "/" + params.id;
//   const res = await articlesData.getArticles(queryParam);

//   if (res.code !== 200) {
//   }
//   setArticleEdit(res.data);

//   console.log({ res });
// }, [params]);

//   if (mode === "edit") {
//     setSelectCountry(articleEdit?.country?.name)
//     setSelectCity(articleEdit?.city.name)
//     setSelectCategory(articleEdit.name)
//     // setListLabel([articleEdit.tags])
//     setTitle(articleEdit.title)
//     setSlug(articleEdit.slug)
//     // setContent(articleEdit.content)
//     // setImageFeatured(articleEdit.image)
//     // setIsLocation()
//     setPlaceName(articleEdit.placeName)
//     setPlaceAddress(articleEdit.placeAddress)
//     setPlaceLatitude(articleEdit.placeLatitude)
//     setPlaceLongitude(articleEdit.placeLongitude)
//     // setListSubArticle(articleEdit.subArticles)
//     // setListImageGallery(articleEdit.ArticleGallery)
// }

  return (
    <div className="articles d-flex flex-column" style={{ marginTop: "6.5rem", gap: "4.5rem" }}>
      <div className="container d-flex flex-column gap-5">
        <div className="d-flex justify-content-between">
          <h1>Your Articles</h1>

          <a type="button" href="/post?mode=add" className="rounded mb-2 me-3 btn btn-dark btn-lg">
            Write Your Article
          </a>
        </div>
        <div className="d-flex flex-wrap justify-content-between align-items-center gap-2 " style={{ borderBottom: "1px grey solid" }}>
          <div className="d-flex flex-wrap gap-4">
            {["Published (" + published + ")", "Review (" + review + ")", "Draft (" + draft + ")", "Comments (" + comments + ")"].map((item, index) => (
              <div key={item} className={`p-2 ${activeCategory === item && "border-bottom-blue"}`}>
                <a href="#" onClick={() => setActiveCategory(item)} className={`text-black text-decoration-none ${activeCategory === item && "text-blue"}`} style={{ fontSize: "18px", color: "black" }}>
                  {item}
                </a>
              </div>
            ))}
          </div>
        </div>
        <div className="row g-4 justify-content-center">
          <div className="col-sm-12 col-md-8">
            <div className="flex flex-column gap-4">
              {activeCategory === "Published (" + published + ")" && articles.data?.articles.published?.length
                ? articles.data?.articles.published?.map((article, index) => <CardUserPosts deleteArticle={deleteArticle} key={index} article={article} type="published" />)
                : ""}
              {activeCategory === "Review (" + review + ")" && articles.data?.articles.review?.length ? articles.data?.articles.review?.map((article, index) => <CardUserPosts key={index} article={article} type="review" />) : ""}
              {activeCategory === "Draft (" + draft + ")" && articles.data?.articles.draft?.length ? articles.data?.articles.draft?.map((article, index) => <CardUserPosts key={index} article={article} type="draft" />) : ""}
              {activeCategory === "Comments (" + comments + ")" && articles.data?.comments?.length ? articles.data?.comments?.map((article, index) => <CardUserPosts key={index} article={article} type="comments" />) : ""}
            </div>
          </div>
          <div className="col-md-4 row mt-0 g-5">
            <RecommendedTopics />
            <RecommendedArticles />
            <RecommendedBuddies context="Recommended Buddies" />
          </div>
        </div>
      </div>
    </div>
  );
}
