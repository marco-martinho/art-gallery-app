import "./ArtPieces.css";
import type { ArtPiecesProps } from "../../types";
import ArtPiecePreview from "../ArtPiecePreview/ArtPiecePreview";

export default function ArtPieces({
  pieces,
  artPieceInfo,
  onToggleFavorite,
}: ArtPiecesProps) {
  return (
    <ul className="art-list">
      {pieces.map((piece) => {
        const pieceInfo = artPieceInfo.find((info) => info.slug === piece.slug);
        const isFavorite = pieceInfo?.isFavorite ?? false;
        return (
          <li key={piece.slug} className="art-piece">
            <ArtPiecePreview
              name={piece.name}
              imageSource={piece.imageSource}
              artist={piece.artist}
              slug={piece.slug}
              isFavorite={isFavorite}
              onToggleFavorite={() => onToggleFavorite(piece.slug)}
            />
          </li>
        );
      })}
    </ul>
  );
}
