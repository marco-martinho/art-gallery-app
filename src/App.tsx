import "./styles.css";

import useSWR from "swr";

import type { ArtPiece } from "./types";
import ArtPiecePreview from "./components/ArtPiecePreview/ArtPiecePreview";

async function fetcher(url: string): Promise<ArtPiece[]> {
  const response = await fetch(url);
  if (!response.ok) {
    throw new Error("Art pieces cannot be found");
  }
  const data: ArtPiece[] = await response.json();
  return data;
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

  return (
    <main>
      <h1>Art Gallery</h1>

      <ArtPiecePreview
        name="Jane knows everything"
        artist="Jane Knowwy"
        imageSource="https://placehold.co/300x200"
      />
    </main>
  );
}
