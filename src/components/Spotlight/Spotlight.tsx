import "./Spotlight.css";
import { SpotlightProps } from "../../types";

import { getRandomArtPiece } from "../../utils/getRandomArtPiece";

import { useState } from "react";

export default function Spotlight({ pieces }: SpotlightProps) {
  const [spotlightPiece] = useState(() => getRandomArtPiece(pieces));
  return (
    <>
      <img src={spotlightPiece.imageSource} alt={spotlightPiece.name} />
      <p>{spotlightPiece.artist}</p>
    </>
  );
}
