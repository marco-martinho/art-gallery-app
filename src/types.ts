// Application-wide theme
type Theme = "light" | "dark";

// Issue 1 - Gallery Page (Keitha)
type ArtPiece = {
  imageSource: string;
  artist: string;
  name: string;
  year: string;
  genre: string;
  colors: string[];
  slug: string;
};

type ArtPiecesProps = {
  pieces: ArtPiece[];
  artPieceInfo: ArtPieceInfo[];
  onToggleFavorite: (slug: string) => void;
};

// Issue 2 - Spotlight Page (Keitha)
type SpotlightProps = {
  pieces: ArtPiece[];
  artPieceInfo: ArtPieceInfo[];
  onToggleFavorite: (slug: string) => void;
};

// Issue 3 - App Navigation Design + Bonus Epoch routes (Marco)
type ArtPeriodProps = {
  pieces: ArtPiece[];
};

type EpochDetailsProps = {
  pieces: ArtPiece[];
  artPieceInfo: ArtPieceInfo[];
  onToggleFavorite: (slug: string) => void;
};

// Issue 4 - Art Piece Details Page (Marco)
type ArtPieceDetailsProps = {
  pieces: ArtPiece[];
  artPieceInfo: ArtPieceInfo[];
  onToggleFavorite: (slug: string) => void;
  onAddComment: (slug: string, text: string) => void;
};

// Issue 5/6 - Mark Art Pieces as Favorites (Keitha)
type FavoriteButtonProps = {
  isFavorite: boolean;
  onToggleFavorite: () => void;
};

type ArtPieceProps = {
  imageSource: string;
  name: string;
  artist: string;
  slug: string;
  isFavorite: boolean;
  onToggleFavorite: () => void;
};

// Issue 6/7 - Favorites Page / Comments for Art Pieces (Keitha / Marco)
type ArtPieceComment = {
  text: string;
  date: string;
};

type ArtPieceInfo = {
  slug: string;
  isFavorite: boolean;
  comments: ArtPieceComment[];
};

// Issue 8 - Show Color Palette (Marco)
type ColorPaletteProps = {
  colors: string[];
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
  Theme,
};
