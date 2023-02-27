import { useState, useEffect } from "react";
import { CommentForm } from "../components";

export function Comment({ likeComment, updateComment, comment, addComment, activeComment, setActiveComment, currentId, userId, deleteComment }) {
  const fiveMinutes = 100000000000;
  const timePassed = new Date() - new Date(comment.createdAt) > fiveMinutes;
  const canReply = Boolean(userId);
  const canEdit = userId === comment.createdBy && !timePassed;
  const canDelete = userId === comment.createdBy;
  const isReplying = activeComment && activeComment.type === "replying" && activeComment.id === comment.id;
  const isEditing = activeComment && activeComment.type === "editing" && activeComment.id === comment.id;
  const subComment = Boolean(comment.isSubComment === true);
  const mainCommentId = subComment === true ? comment.mainCommentId : comment.id;
  const replyTo = subComment === true ? comment.replyTo : comment.userId;
  const isSubComment = true;
  return (
    <div className="comment">
      <div className="d-flex gap-3">
        <img src="https://source.unsplash.com/300x300?person" style={{ width: "2.5rem", height: "2.5rem" }} className="rounded-circle" alt={comment.user.traveler?.name} />
        <div>
          <a href="#" className="text-decoration-none" style={{ fontSize: "16px", fontWeight: "700" }}>
            {comment?.user?.traveler?.name}
            {comment.replyTo !== null && (
              <a href="#" className="ps-2 text-decoration-none">
                &#8674;
                {comment?.replyToUser?.traveler?.name}
              </a>
            )}
          </a>
          {!isEditing && (
            <p
              style={{
                marginBottom: "2px",
                fontSize: "16px",
                fontWeight: "400",
              }}
            >
              {comment.comment}
            </p>
          )}
          {isEditing && <CommentForm submitLabel="Update" initialText={comment.comment} handleSubmit={(text) => updateComment(text, comment.id, isSubComment, mainCommentId)} handleCancel={() => setActiveComment(null)} />}

          <div className="d-flex gap-2">
            <p></p>
            <a onClick={() => likeComment(comment.id)} className="text-decoration-none" style={{ fontSize: "12px", fontWeight: "400", cursor: "pointer" }}>
              Like
            </a>
            {canReply && (
              <a onClick={() => setActiveComment({ id: comment.id, type: "replying" })} className="text-decorationn" style={{ fontSize: "12px", fontWeight: "400", cursor: "pointer" }}>
                Reply
              </a>
            )}
            {canEdit && (
              <a onClick={() => setActiveComment({ id: comment.id, type: "editing" })} className="text-decoration-none" style={{ fontSize: "12px", fontWeight: "400", cursor: "pointer" }}>
                Edit
              </a>
            )}
            {canDelete && (
              <a onClick={() => deleteComment(comment.id)} className="text-decoration-none" style={{ fontSize: "12px", fontWeight: "400", cursor: "pointer" }}>
                Delete
              </a>
            )}
            <p
              className="text-decoration-none"
              style={{
                fontSize: "12px",
                fontWeight: "400",
                color: "#90949C",
              }}
            >
              {comment.createdAt}
            </p>
          </div>
          {isReplying && <CommentForm submitLabel="Reply" handleCancel={() => setActiveComment(null)} handleSubmit={(text) => addComment(text, isSubComment, mainCommentId, replyTo)} />}
        </div>
      </div>
      {comment.subComments?.length
        ? comment.subComments
            ?.sort((a, b) => new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime())
            .map((reply, index) => (
              <div className="px-3" style={{ borderLeft: "1px black dashed", marginLeft: "3.5rem" }}>
                <Comment
                  comment={reply}
                  key={reply.id}
                  replies={reply.mainCommentIId}
                  userId={userId}
                  deleteComment={deleteComment}
                  addComment={addComment}
                  activeComment={activeComment}
                  setActiveComment={setActiveComment}
                  updateComment={updateComment}
                  likeComment={likeComment}
                />
              </div>
            ))
        : ""}
    </div>
  );
}
