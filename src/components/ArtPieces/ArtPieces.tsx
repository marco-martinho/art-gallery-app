import "./ArtPieces.css";
import type { ArtPiece, ArtPiecesProps } from "../../types";
import ArtPiecePreview from "../ArtPiecePreview/ArtPiecePreview";

export default function ArtPieces({ pieces }: ArtPiecesProps) {
  return (
    <ul>
      {pieces.map((piece) => {
        return (
          <li key={piece.slug}>
            <ArtPiecePreview
              name={piece.name}
              imageSource={piece.imageSource}
              artist={piece.artist}
            />
          </li>
        );
      })}
    </ul>
  );
}
