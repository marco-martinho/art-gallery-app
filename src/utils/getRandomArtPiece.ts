import type { ArtPiece } from "../types";

function getRandomArtPiece(pieces: ArtPiece[]): ArtPiece {
  const index = Math.floor(Math.random() * pieces.length);
  return pieces[index];
}

export { getRandomArtPiece };
