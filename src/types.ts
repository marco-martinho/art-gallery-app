type ArtPiece = {
  imageSource: string;
  artist: string;
  name: string;
  year: string;
  genre: string;
  colors: string[];
  slug: string;
};

type ArtPieceProps = {
  imageSource: string;
  name: string;
  artist: string;
  slug: string;
};

type ArtPiecesProps = {
  pieces: ArtPiece[];
};

type SpotlightProps = {
  pieces: ArtPiece[];
};

type ArtPieceDetailsProps = {
  pieces: ArtPiece[];
};

type ArtPeriodProps = {
  pieces: ArtPiece[];
};

type ColorPaletteProps = {
  colors: string[];
};

export type {
  ArtPiece,
  ArtPieceProps,
  ArtPiecesProps,
  SpotlightProps,
  ArtPieceDetailsProps,
  ArtPeriodProps,
  ColorPaletteProps,
};
