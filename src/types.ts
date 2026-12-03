type ArtPiece = {
  imageSource: string;
  artist: string;
  name: string;
  year: string;
  genre: string;
  colors: string[];
  slug: string;
};

type ArtPieceComment = {
  text: string;
  date: string;
};

type ArtPieceInfo = {
  slug: string;
  isFavorite: boolean;
  comments: ArtPieceComment[];
};

type ArtPieceProps = {
  imageSource: string;
  name: string;
  artist: string;
  slug: string;
  isFavorite: boolean;
  onToggleFavorite: () => void;
};

type ArtPieceDetailsProps = {
  pieces: ArtPiece[];
  artPieceInfo: ArtPieceInfo[];
  onToggleFavorite: (slug: string) => void;
  onAddComment: (slug: string, text: string) => void;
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

type ArtPeriodProps = {
  pieces: ArtPiece[];
};

export type {
  ArtPiece,
  ArtPieceComment,
  ArtPieceInfo,
  ArtPieceProps,
  ArtPiecesProps,
  SpotlightProps,
  ArtPieceDetailsProps,
  ColorPaletteProps,
  FavoriteButtonProps,
  EpochDetailsProps,
};
