import { useState, useEffect, useContext } from "react";
import * as articlesData from "../data/articles";
import { Comment, CommentForm } from "../components";
import axios from "axios";
import AuthContext from "./shared/AuthContext";
import Swal from "sweetalert2";

export function Comments({ currentId }) {
  const { user } = useContext(AuthContext);
  const [comments, setComments] = useState([]);
  const [activeComment, setActiveComment] = useState(null);
  useEffect(() => {
    const getArticles = async () => {
      const queryParam = "/" + currentId + "/comments";
      const res = await articlesData.getArticles(queryParam);

      if (res.code !== 200) {
      }
      setComments(() => res?.data);
    // console.log({ res });

    };
    getArticles();
  }, [currentId]);
  const rootComments = comments?.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()).filter((comment) => comment.isSubComment === false);
  // console.log(comments);
  const token = JSON.parse(localStorage.getItem("tokens"))?.data.access_token;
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
        // console.log({text, isSubComment, mainCommentId, replyTo})
        setComments(comment?.data?.data.allComments);

        // window.location.reload();
        setActiveComment(null);
        // console.log(comment.data.data.allComments)
        console.table(comment.data.data.allComments)
      })
      .catch((error) => {
        alert(error.response?.data);
        // console.log(text + " " + isSubComment + " " + mainCommentId + " " + replyTo);
      });
  };
  console.log(comments)
  const deleteComment = async (commentId) => {
    axios.defaults.headers.common["Authorization"] = `Bearer ${token}`;
    Swal.fire({
      title: "Are you sure?",
      text: "Once deleted, you will not be able to recover this comment!",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#3085d6",
      cancelButtonColor: "#d33",
      confirmButtonText: "Yes, delete it!",
    }).then((result) => {
      if (result.isConfirmed) {
      axios
        .delete(`http://localhost:3000/article/comments/${commentId}`, {})
        .then((comment) => {
          Swal.fire("Deleted!", "Your comment has been deleted.", "success").then((result) => {
            if (result.isConfirmed) {
              setComments(comment.data.data.allComments)
            }
          });
        })
        .catch((error) => {
          alert(error.response?.data);
        });
      } else {
        Swal.fire("Your comment is safe!");
      }    
    })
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
        // window.location.reload();
        setActiveComment(false)
        setComments(comment.data.data.allComments);
        // console.log(comment.data.data.allComments);
      })
      .catch((error) => {
        alert(error.response?.data);
        // console.log(text + " " + isSubComment + " " + mainCommentId);
      });
  };
  
  


  return (
    <div className="comment">
      <CommentForm submitLabel="Send" handleSubmit={(text) => addComment(text, false, null, null)} />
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
                mainCommentId={rootComment.id}
              />
            ))
        : ""}
    </div>
  );
}
