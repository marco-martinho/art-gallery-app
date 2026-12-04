import { useState } from "react";
import type { SpotlightProps } from "../../types";
import { getRandomArtPiece } from "../../utils/getRandomArtPiece";
import { Link } from "react-router";
import "./Spotlight.css";
import FavoriteButton from "../FavoriteButton/FavoriteButton";

export default function Spotlight({
  pieces,
  artPieceInfo,
  onToggleFavorite,
}: SpotlightProps) {
  const [spotlightPiece] = useState(() => getRandomArtPiece(pieces));
  const pieceInfo = artPieceInfo.find(
    (info) => info.slug === spotlightPiece.slug
  );
  const isFavorite = pieceInfo?.isFavorite ?? false;
  return (
    <section className="spotlight">
      <article>
        <FavoriteButton
          isFavorite={isFavorite}
          onToggleFavorite={() => onToggleFavorite(spotlightPiece.slug)}
        />
        <Link to={`/art-pieces/${spotlightPiece.slug}`}>
          <img src={spotlightPiece.imageSource} alt={spotlightPiece.name} />
          <p>{spotlightPiece.name}</p>
          <p>
            by <strong>{spotlightPiece.artist}</strong>
          </p>
        </Link>
      </article>
    </section>
  );
}
