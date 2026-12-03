type ArtPiece = {
  imageSource: string;
  artist: string;
  name: string;
  year: string;
  genre: string;
  slug: string;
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
  isFavorite: boolean;
  onToggleFavorite: () => void;
};

type EpochDetailsProps = {
  pieces: ArtPiece[];
  artPieceInfo: ArtPieceInfo[];
  onToggleFavorite: (slug: string) => void;
};

type ArtPiecesProps = {
  pieces: ArtPiece[];
  artPieceInfo: ArtPieceInfo[];
  onToggleFavorite: (slug: string) => void;
};

type SpotlightProps = {
  pieces: ArtPiece[];
  artPieceInfo: ArtPieceInfo[];
  onToggleFavorite: (slug: string) => void;
};

type FavoriteButtonProps = {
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
  EpochDetailsProps,
};
