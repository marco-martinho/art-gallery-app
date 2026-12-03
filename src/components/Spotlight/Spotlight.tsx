import "./Spotlight.css";

import { useState } from "react";
import { Link } from "react-router";

import type { SpotlightProps } from "../../types";
import { getRandomArtPiece } from "../../utils/getRandomArtPiece";

import FavoriteButton from "../FavoriteButton/FavoriteButton";

export default function Spotlight({ pieces }: SpotlightProps) {
  const [spotlightPieces] = useState(() => {
    const firstPiece = getRandomArtPiece(pieces);
    const remainingPieces = pieces.filter(
      (piece) => piece.slug !== firstPiece.slug
    );
    const secondPiece = getRandomArtPiece(remainingPieces);

    return [firstPiece, secondPiece];
  });

  return (
    <section className="spotlight">
      {spotlightPieces.map((piece) => (
        <article key={piece.slug}>
          <FavoriteButton
            isFavorite={false}
            onToggleFavorite={() => handleToggleFavorite}
          />
          <Link to={`/art-pieces/${piece.slug}`}>
            <img src={piece.imageSource} alt={piece.name} />
            <p>{piece.name}</p>
          </Link>
          <p>
            by <strong>{piece.artist}</strong>
          </p>
        </article>
      ))}
    </section>
  );
}
