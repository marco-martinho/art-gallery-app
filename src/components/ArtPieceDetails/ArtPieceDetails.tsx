import { useParams, Link } from "react-router";
import type { ArtPieceDetailsProps } from "../../types";
import { getArtPeriod } from "../../utils/artPeriods";
import ColorPalette from "../ColorPalette/ColorPalette";
import Comments from "../Comments/Comments";
import "./ArtPieceDetails.css";
import FavoriteButton from "../FavoriteButton/FavoriteButton";
import CommentForm from "../Comments/CommentForm/CommentForm";

export default function ArtPieceDetails({
  pieces,
  artPieceInfo,
  onToggleFavorite,
  onAddComment,
}: ArtPieceDetailsProps) {
  const { slug } = useParams();
  const artPiece = pieces.find((piece) => piece.slug === slug);

  if (!artPiece) {
    return <p>Art piece not found</p>;
  }

  const currentArtPieceInfo = artPieceInfo.find((piece) => piece.slug === slug);

  const artPeriod = getArtPeriod(artPiece.year);

  const pieceInfo = artPieceInfo.find((info) => info.slug === artPiece.slug);
  const isFavorite = pieceInfo?.isFavorite ?? false;

  return (
    <section className="art-piece-details">
      <FavoriteButton
        isFavorite={isFavorite}
        onToggleFavorite={() => onToggleFavorite(artPiece.slug)}
      />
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
      <Comments comments={currentArtPieceInfo?.comments ?? []} />
      <CommentForm onAddComment={(text) => onAddComment(artPiece.slug, text)} />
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
