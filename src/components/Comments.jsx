import { useState, useEffect, useContext } from "react";
import { Comment, CommentForm } from "../components";
import axios from "axios";
import AuthContext from "./shared/AuthContext";
import Swal from "sweetalert2";
import { BASE_URL } from "../config/config";
import * as auth from "../utils/auth";
import * as articlesData from "../data/articles";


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
  const addComment = async (text, isSubComment, mainCommentId, replyTo) => {
    console.log(text + " " + isSubComment + " " + mainCommentId + " " + replyTo);
    auth.setHeaderToken();
    const comment = await axios
      .post(`${BASE_URL}/articles/${currentId}/comments`, {
        comment: text,
        isSubComment: isSubComment,
        mainCommentId: mainCommentId,
        replyTo: replyTo,
      })
      .then((comment) => {
        setComments(comment?.data?.data.allComments);
        setActiveComment(null);
        console.table(comment.data.data.allComments)
      })
      .catch((error) => {
        alert(error.response?.data);
      });
  };
  const deleteComment = async (commentId) => {
    auth.setHeaderToken();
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
        .delete(`${BASE_URL}/article/comments/${commentId}`, {})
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
    auth.setHeaderToken();
    const updatecomment = await axios
      .patch(`${BASE_URL}/article/comments/${commentId}`, {
        comment: text,
        isSubComment: isSubComment,
        mainCommentId: mainCommentId,
      })
      .then((comment) => {
        setActiveComment(false)
        setComments(comment.data.data.allComments);
      })
      .catch((error) => {
        alert(error.response?.data);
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
