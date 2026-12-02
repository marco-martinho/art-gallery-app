import "./styles.css";

import useSWR from "swr";
import { Routes, Route } from "react-router";

import type { ArtPiece, ArtPieceInfo } from "./types";

import ArtPieces from "./components/ArtPieces/ArtPieces";
import Spotlight from "./components/Spotlight/Spotlight";
import { useState } from "react";

async function fetcher(url: string): Promise<ArtPiece[]> {
  const response = await fetch(url);
  if (!response.ok) {
    throw new Error("Art pieces cannot be found");
  }
  const data: ArtPiece[] = await response.json();
  return data;
}

export default function App() {
  const [artPieceInfo, setArtPieceInfo] = useState<ArtPieceInfo[]>([]);

  function toggleFavoriteArtPiece(slug) {}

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
        <Route path="/" element={<Spotlight pieces={data} />} />
        <Route path="/art-pieces" element={<ArtPieces pieces={data} />} />
      </Routes>
    </main>
  );
}
