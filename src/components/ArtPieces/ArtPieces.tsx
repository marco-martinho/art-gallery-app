import "./ArtPieces.css";
import type { ArtPiecesProps } from "../../types";
import ArtPiecePreview from "../ArtPiecePreview/ArtPiecePreview";

export default function ArtPieces({ pieces }: ArtPiecesProps) {
  return (
    <ul className="art-list">
      {pieces.map((piece) => {
        return (
          <li key={piece.slug} className="art-piece">
            <ArtPiecePreview
              name={piece.name}
              imageSource={piece.imageSource}
              artist={piece.artist}
              slug={piece.slug}
            />
          </li>
        );
      })}
    </ul>
  );
}
