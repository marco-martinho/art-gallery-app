import { useParams } from "react-router";
import type { ArtPiece, EpochDetailsProps } from "../../types";
import ArtPiecePreview from "../ArtPiecePreview/ArtPiecePreview";
import "./EpochDetails.css";

const periods = [
  {
    title: "Historical Art",
    years: "X–XVII",
    slug: "historical-art",
    centuries: [10, 11, 12, 13, 14, 15, 16, 17],
  },
  {
    title: "Early Modern Art",
    years: "XVIII",
    slug: "early-modern-art",
    centuries: [18],
  },
  { title: "Modern Art", years: "XIX", slug: "modern-art", centuries: [19] },
  {
    title: "Contemporary Art",
    years: "XX–XXI",
    slug: "contemporary-art",
    centuries: [20, 21],
  },
];

export default function EpochDetails({
  pieces,
  artPieceInfo,
  onToggleFavorite,
}: EpochDetailsProps) {
  const { period } = useParams();

  const selectedPeriod = periods.find((item) => item.slug === period);

  if (!selectedPeriod) {
    return <p>Historical period not found</p>;
  }

  const periodPieces = pieces.filter((piece) => {
    const year = Number(piece.year.match(/\d{4}/)?.[0]);
    const century = Math.ceil(year / 100);

    return selectedPeriod.centuries.includes(century);
  });

  return (
    <section>
      <h2>
        {selectedPeriod.title} ({selectedPeriod.years})
      </h2>

      <ul
        className={
          periodPieces.length > 12 ? "art-list" : "art-list epoch-art-list"
        }
      >
        {periodPieces.map((piece) => {
          const pieceInfo = artPieceInfo.find(
            (info) => info.slug === piece.slug
          );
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
    </section>
  );
}
