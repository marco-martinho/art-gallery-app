import "./styles.css";

import useSWR from "swr";
import { Routes, Route } from "react-router";
import { useState, useEffect } from "react";

import type { ArtPiece, ArtPieceInfo } from "./types";

import ArtPieces from "./components/ArtPieces/ArtPieces";
import ArtPieceDetails from "./components/ArtPieceDetails/ArtPieceDetails";
import Navigation from "./components/Navigation/Navigation";
import Spotlight from "./components/Spotlight/Spotlight";
import Epoch from "./components/Epoch/Epoch";
import EpochDetails from "./components/EpochDetails/EpochDetails";

async function fetcher(url: string): Promise<ArtPiece[]> {
  const response = await fetch(url);
  if (!response.ok) {
    throw new Error("Art pieces cannot be found");
  }
  const data: ArtPiece[] = await response.json();
  return data;
}
function loadArtPiecesInfo(): ArtPieceInfo[] {
  const storedArtPieceInfo = localStorage.getItem("artPiecesInfo");
  if (storedArtPieceInfo === null) {
    return [];
  } else {
    const parsedInfo: ArtPieceInfo[] = JSON.parse(storedArtPieceInfo);
    return parsedInfo;
  }
}

export default function App() {
  const [artPieceInfo, setArtPieceInfo] =
    useState<ArtPieceInfo[]>(loadArtPiecesInfo);
  useEffect(() => {
    localStorage.setItem("artPiecesInfo", JSON.stringify(artPieceInfo));
  }, [artPieceInfo]);

  function toggleFavoriteArtPiece(slug: string) {
    const existingInfo = artPieceInfo.find((piece) => piece.slug === slug);
    if (existingInfo) {
      setArtPieceInfo(
        artPieceInfo.map((info) =>
          info.slug === slug ? { ...info, isFavorite: !info.isFavorite } : info
        )
      );
    } else {
      setArtPieceInfo([
        ...artPieceInfo,
        { slug, isFavorite: true, comments: [] },
      ]);
    }
  }

  function addComment(slug: string, text: string) {
    const newComment = {
      text,
      date: new Date().toISOString(),
    };

    const existingInfo = artPieceInfo.find((piece) => piece.slug === slug);

    if (existingInfo) {
      setArtPieceInfo(
        artPieceInfo.map((info) =>
          info.slug === slug
            ? { ...info, comments: [...info.comments, newComment] }
            : info
        )
      );
    } else {
      setArtPieceInfo([
        ...artPieceInfo,
        { slug, isFavorite: false, comments: [newComment] },
      ]);
    }
  }

  function isArtPieceFavorite(slug: string): boolean {
    const pieceInfo = artPieceInfo.find((info) => info.slug === slug);
    const isFavorite = pieceInfo?.isFavorite ?? false;
    return isFavorite;
  }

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

  const favoritePieces = data.filter((piece) => isArtPieceFavorite(piece.slug));

  return (
    <main>
      <h1>Art Gallery</h1>
      <Navigation />
      <Routes>
        <Route
          path="/"
          element={
            <Spotlight
              pieces={data}
              artPieceInfo={artPieceInfo}
              onToggleFavorite={toggleFavoriteArtPiece}
            />
          }
        />
        <Route
          path="/art-pieces"
          element={
            <ArtPieces
              pieces={data}
              artPieceInfo={artPieceInfo}
              onToggleFavorite={toggleFavoriteArtPiece}
            />
          }
        />
        <Route
          path="/art-pieces/:slug"
          element={
            <ArtPieceDetails
              pieces={data}
              artPieceInfo={artPieceInfo}
              onToggleFavorite={toggleFavoriteArtPiece}
              onAddComment={addComment}
            />
          }
        />
        <Route path="/epoch" element={<Epoch pieces={data} />} />
        <Route
          path="/art-periods/:period"
          element={
            <EpochDetails
              pieces={data}
              artPieceInfo={artPieceInfo}
              onToggleFavorite={toggleFavoriteArtPiece}
            />
          }
        />
        <Route
          path="/favorites"
          element={
            <ArtPieces
              pieces={favoritePieces}
              artPieceInfo={artPieceInfo}
              onToggleFavorite={toggleFavoriteArtPiece}
            />
          }
        />
        <Route path="*" element={<p>Page not found</p>} />
      </Routes>
    </main>
  );
}
