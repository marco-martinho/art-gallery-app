import "./styles.css";

import useSWR from "swr";
import { Routes, Route } from "react-router";

import type { ArtPiece } from "./types";
import ArtPieces from "./components/ArtPieces/ArtPieces";
import ArtPiecePreview from "./components/ArtPiecePreview/ArtPiecePreview";

async function fetcher(url: string): Promise<ArtPiece[]> {
  const response = await fetch(url);
  if (!response.ok) {
    throw new Error("Art pieces cannot be found");
  }
  const data: ArtPiece[] = await response.json();
  return data;
}

function getRandomArtpiece(pieces: ArtPiece[]) {
  const index = Math.floor(Math.random() * pieces.length);
  return pieces[index];
}

export default function App() {
  const { data, error, isLoading } = useSWR(
    "https://example-apis.vercel.app/api/art",
    fetcher
  );

  if (isLoading) {
    return "Loading...";
  }
  if (error) {
    return error.message;
  }
  if (!data) {
    return "No art pieces found";
  }

  return (
    <main>
      <h1>Art Gallery</h1>
      <Routes>
        <Route path="/" element={<ArtPieces pieces={data} />} />
        <Route path="/art-pieces" element={<ArtPieces pieces={data} />} />
      </Routes>
    </main>
  );
}
