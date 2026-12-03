import type { ArtPieceComment } from "../../types";
import "./Comments.css";

type CommentsProps = {
  comments: ArtPieceComment[];
};

export default function Comments({ comments }: CommentsProps) {
  return (
    <section className="comments">
      <h3>Comments</h3>
      {comments.map((comment, index) => (
        <article key={index}>
          <p>{comment.text}</p>
          <time dateTime={comment.date}>
            {new Date(comment.date).toLocaleString()}
          </time>
        </article>
      ))}
    </section>
  );
}
