type ArtPiece = {
  imageSource: string;
  artist: string;
  name: string;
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
};

type ArtPiecesProps = {
  pieces: ArtPiece[];
};

type SpotlightProps = {
  pieces: ArtPiece[];
};

export type {
  ArtPiece,
  ArtPieceInfo,
  ArtPieceProps,
  ArtPiecesProps,
  SpotlightProps,
};
