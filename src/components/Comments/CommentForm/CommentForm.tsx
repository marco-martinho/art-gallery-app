import { useState } from "react";
import type { FormEvent } from "react";
import "../Comments.css";

type CommentFormProps = {
  onAddComment: (text: string) => void;
};

export default function CommentForm({ onAddComment }: CommentFormProps) {
  const [comment, setComment] = useState("");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!comment.trim()) {
      return;
    }

    onAddComment(comment.trim());
    setComment("");
  }

  return (
    <form className="comment-form" onSubmit={handleSubmit}>
      <label htmlFor="comment">Your comment</label>
      <textarea
        id="comment"
        value={comment}
        onChange={(event) => setComment(event.target.value)}
      />
      <button type="submit" disabled={!comment.trim()}>
        Add comment
      </button>
    </form>
  );
}
