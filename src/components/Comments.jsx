import { useState, useEffect, useContext } from "react";
import * as articlesData from "../data/articles";
import { Comment, CommentForm } from "../components";
import axios from "axios";
import AuthContext from "./shared/AuthContext";

export function Comments({ currentId }) {
  const { user } = useContext(AuthContext);
  const [comments, setComments] = useState([]);
  const [activeComment, setActiveComment] = useState(null);
  useEffect(async () => {
    const queryParam = "/" + currentId + "/comments";
    const res = await articlesData.getArticles(queryParam);

    if (res.code !== 200) {
    }
    setComments(() => res.data);

    // console.log({ res });
  }, [currentId]);
  const rootComments = comments.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()).filter((comment) => comment.isSubComment === false);
  // console.log(comments);
  const token = JSON.parse(localStorage.getItem("tokens")).data.access_token;
  const addComment = async (text, isSubComment, mainCommentId, replyTo) => {
    console.log(text + " " + isSubComment + " " + mainCommentId + " " + replyTo);
    axios.defaults.headers.common["Authorization"] = `Bearer ${token}`;
    const comment = await axios
      .post("http://localhost:3000/articles/" + currentId + "/comments", {
        comment: text,
        isSubComment: isSubComment,
        mainCommentId: mainCommentId,
        replyTo: replyTo,
      })
      .then((comment) => {
        setComments([comment?.data, ...comments]);
        window.location.reload();
        setActiveComment(null);
      })
      .catch((error) => {
        alert(error.response?.data);
        console.log(text + " " + isSubComment + " " + mainCommentId + " " + replyTo);
      });
  };
  const deleteComment = async (commentId) => {
    axios.defaults.headers.common["Authorization"] = `Bearer ${token}`;
    if (window.confirm("Are you sure that you want to remove comment?")) {
      const deleteComment = await axios
        .delete(`http://localhost:3000/article/comments/${commentId}`, {})
        .then((comment) => {
          window.location.reload();
        })
        .catch((error) => {
          alert(error.response?.data);
        });
    }
  };
  const updateComment = async (text, commentId, isSubComment, mainCommentId) => {
    axios.defaults.headers.common["Authorization"] = `Bearer ${token}`;
    const updatecomment = await axios
      .patch(`http://localhost:3000/article/comments/${commentId}`, {
        comment: text,
        isSubComment: isSubComment,
        mainCommentId: mainCommentId,
      })
      .then((comment) => {
        // setComments([...comments])
        window.location.reload();
        setActiveComment(null);
      })
      .catch((error) => {
        alert(error.response?.data);
        console.log(text + " " + isSubComment + " " + mainCommentId);
      });
  };
  // console.log(deleteComment)
  const likeComment = async (commentId) => {
    axios.defaults.headers.common["Authorization"] = `Bearer ${token}`;
    const likeComment = await axios
      .post("http://localhost:3000/article/comments/" + commentId + "/like", {})
      .then(() => {
        alert("success");
        // window.location.reload()
      })
      .catch((error) => {
        alert(error.response?.data);
      });
  };

  console.log(comments);

  // console.log(localStorage)
  return (
    <div className="comment">
      <CommentForm submitLabel="Write" handleSubmit={(text) => addComment(text, false, null, null)} />
      {comments.length
        ? comments
            .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
            .filter((comment) => comment.isSubComment === false)
            .map((rootComment) => (
              <Comment
                key={rootComment.id}
                comment={rootComment}
                currentId={currentId}
                userId={user.id}
                deleteComment={deleteComment}
                activeComment={activeComment}
                setActiveComment={setActiveComment}
                addComment={addComment}
                updateComment={updateComment}
                likeComment={likeComment}
              />
            ))
        : ""}
    </div>
  );
}
