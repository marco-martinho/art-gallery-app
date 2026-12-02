import "./ArtPiecePreview.css";
import type { ArtPieceProps } from "../../types";
import { Link } from "react-router";

export default function ArtPiecePreview({
  imageSource,
  name,
  artist,
  slug,
}: ArtPieceProps) {
  return (
    <article>
      <Link to={`/art-pieces/${slug}`}>
        <img src={imageSource} alt={name} />
        <p>{name}</p>
      </Link>
      <p>
        by <strong>{artist}</strong>
      </p>
    </article>
  );
}
