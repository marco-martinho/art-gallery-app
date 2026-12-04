import { useState } from "react";
import { Link } from "react-router";
import type { ArtPiece } from "../../types";
import "./Epoch.css";

type EpochProps = {
  pieces: ArtPiece[];
};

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
  {
    title: "Modern Art",
    years: "XIX",
    slug: "modern-art",
    centuries: [19],
  },
  {
    title: "Contemporary Art",
    years: "XX–XXI",
    slug: "contemporary-art",
    centuries: [20, 21],
  },
];

export default function Epoch({ pieces }: EpochProps) {
  const [representatives] = useState(() =>
    periods.map((period) => {
      const periodPieces = pieces.filter((piece) => {
        const year = Number(piece.year.match(/\d{4}/)?.[0]);
        const century = Math.ceil(year / 100);

        return period.centuries.includes(century);
      });

      const randomIndex = Math.floor(Math.random() * periodPieces.length);

      return {
        ...period,
        piece: periodPieces[randomIndex],
      };
    })
  );

  return (
    <section className="epoch-list">
      {representatives.map(({ title, years, slug, piece }) => (
        <article className="epoch-card" key={slug}>
          {piece && (
            <Link to={`/art-periods/${slug}`}>
              <img src={piece.imageSource} alt={piece.name} />
              <h2>
                {title} ({years})
              </h2>
            </Link>
          )}
        </article>
      ))}
    </section>
  );
}
