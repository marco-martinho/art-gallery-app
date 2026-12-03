type ArtPiece = {
  imageSource: string;
  artist: string;
  name: string;
  year: string;
  genre: string;
  colors: string[];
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

type ColorPaletteProps = {
  colors: string[];
};

type ArtPieceDetailsProps = {
  pieces: ArtPiece[];
  artPieceInfo: ArtPieceInfo[];
  onToggleFavorite: (slug: string) => void;
};

type ArtPeriodProps = {
  pieces: ArtPiece[];
};

export type {
  ArtPiece,
  ArtPieceInfo,
  ArtPieceProps,
  ArtPiecesProps,
  SpotlightProps,
  ArtPieceDetailsProps,
  ArtPeriodProps,
  ColorPaletteProps,
  FavoriteButtonProps,
  EpochDetailsProps,
};
