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
    <article className="art-preview">
      <FavoriteButton
        isFavorite={isFavorite}
        onToggleFavorite={onToggleFavorite}
      />

      <Link to={`/art-pieces/${slug}`} className="art-preview__link">
        <div className="art-preview__image-wrapper">
          <img src={imageSource} alt={name} />
        </div>

        <div className="art-preview__info">
          <h2>{name}</h2>
          <p>by {artist}</p>
        </div>
      </Link>
    </article>
  );
}
