import { useState, useEffect } from "react";

export function CommentForm({ handleSubmit, submitLabel, initialText = "", handleCancel }) {
  const [Reply, setReply] = useState(false);
  const [text, setText] = useState(initialText);
  const isTextDisabled = text.length === 0;
  const onSubmit = (e) => {
    e.preventDefault();
    handleSubmit(text);
    setText("");
  };
  return (
    <div className="comment">
      <form onSubmit={onSubmit}>
        <div className="d-flex gap-2 mb-2">
          <img src="https://source.unsplash.com/300x300?person" style={{ width: "60px", height: "60px" }} className="rounded-circle" alt={"author"} />
          <textarea
            value={text}
            onChange={(e) => setText(e.target.value)}
            name="comment"
            placeholder="Add a comment..."
            className="rounded p-2"
            style={{ minWidth: `${submitLabel === "Reply" ? "380px" : "93%"}`, minHeight: `${submitLabel === "Reply" ? "20px" : "100px"}` }}
          ></textarea>
        </div>
        <div className="d-flex justify-content-end align-self-end mb-4">
          <button className="btn btn-dark py-1 px-4 shadow" disabled={isTextDisabled}>
            {submitLabel}
          </button>
          {submitLabel !== "Write" && (
            <button className="btn btn-dark py-1 ms-2 px-4 shadow" onClick={handleCancel}>
              Cancle
            </button>
          )}
        </div>
      </form>
    </div>
  );
}
