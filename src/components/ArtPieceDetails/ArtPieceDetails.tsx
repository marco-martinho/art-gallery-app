import { useParams, Link } from "react-router";
import type { ArtPieceDetailsProps } from "../../types";
import { getArtPeriod } from "../../utils/artPeriods";
import ColorPalette from "../ColorPalette/ColorPalette";
import "./ArtPieceDetails.css";

export default function ArtPieceDetails({ pieces }: ArtPieceDetailsProps) {
  const { slug } = useParams();
  const artPiece = pieces.find((piece) => piece.slug === slug);

  if (!artPiece) {
    return <p>Art piece not found</p>;
  }
  const artPeriod = getArtPeriod(artPiece.year);

  return (
    <section className="art-piece-details">
      <h2>{artPiece.name}</h2>
      <img
        className="art-piece-details__image"
        src={artPiece.imageSource}
        alt={artPiece.name}
      />
      <p>{artPiece.artist}</p>
      <p>{artPiece.year}</p>
      <p>{artPiece.genre}</p>
      <ColorPalette colors={artPiece.colors} />
      {artPeriod && (
        <Link
          className="art-piece-details__back-link"
          to={`/art-periods/${artPeriod}`}
        >
          Back to period
        </Link>
      )}
      <Link className="art-piece-details__back-link" to="/art-pieces">
        Back to Gallery
      </Link>
    </section>
  );
}
