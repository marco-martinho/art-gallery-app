type ArtPiece = {
  imageSource: string;
  artist: string;
  name: string;
  slug: string;
  year: string;
};

type ArtPieceInfo = {
  slug: string;
  isFavorite: boolean;
};

type ArtPieceProps = {
  imageSource: string;
  name: string;
  artist: string;
  slug: string;
};

type ArtPiecesProps = {
  pieces: ArtPiece[];
  artPieceInfo: ArtPieceInfo[];
  onToggleFavorite: (slug: string) => void;
};

type SpotlightProps = {
  pieces: ArtPiece[];
};

type FavoriteButtonProps = {
  fill: boolean;
  isFavorite: boolean;
  onToggleFavorite: () => void;
};

export type {
  ArtPiece,
  ArtPieceInfo,
  ArtPieceProps,
  ArtPiecesProps,
  SpotlightProps,
  FavoriteButtonProps,
};
