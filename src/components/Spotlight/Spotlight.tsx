import { useState } from "react";
import type { SpotlightProps } from "../../types";
import { getRandomArtPiece } from "../../utils/getRandomArtPiece";
import { Link } from "react-router";
import "./Spotlight.css";

export default function Spotlight({ pieces }: SpotlightProps) {
  const [spotlightPiece] = useState(() => getRandomArtPiece(pieces));

  return (
    <section className="spotlight">
      <article>
        <Link to={`/art-pieces/${spotlightPiece.slug}`}>
          <img src={spotlightPiece.imageSource} alt={spotlightPiece.name} />
          <p>{spotlightPiece.name}</p>
        </Link>
        <p>
          by <strong>{spotlightPiece.artist}</strong>
        </p>
      </article>
    </section>
  );
}
