import "./ArtPiecePreview.css";

import { Link } from "react-router";

import type { ArtPieceProps } from "../../types";

import FavoriteButton from "../FavoriteButton/FavoriteButton";

export default function ArtPiecePreview({
  imageSource,
  name,
  artist,
  slug,
  isFavorite,
  onToggleFavorite,
}: ArtPieceProps) {
  return (
    <article>
      <FavoriteButton
        isFavorite={isFavorite}
        onToggleFavorite={onToggleFavorite}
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
