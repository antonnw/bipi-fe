import { PostForm } from "../components";
import { useParams} from "react-router-dom";


export function Post() {
  const params = useParams();

  const queryParameters = new URLSearchParams(window.location.search);
  const mode = queryParameters.get("mode");

  return (
    <div className="newPost mt-3">
      <div className="container">
      <h2 className="d-none">Posting Article</h2>
      <h3 className="d-none">article form</h3>
      <p className="d-none">new Article</p>
        <PostForm mode={mode} idArticle={params.id}/>
      </div>
    </div>
  );
}
