import "./ArtPiecePreview.css";

import { Link } from "react-router";

import type { ArtPieceProps } from "../../types";

import FavoriteButton from "../FavoriteButton/FavoriteButton";

export default function ArtPiecePreview({
  imageSource,
  name,
  artist,
  slug,
}: ArtPieceProps) {
  return (
    <article>
      <FavoriteButton
        isFavorite={false}
        onToggleFavorite={() => handleToggleFavorite}
      />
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
