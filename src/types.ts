type ArtPiece = {
  imageSource: string;
  artist: string;
  name: string;
  slug: string;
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
  imageSource: string;
  artist: string;
  name: string;
};

export type { ArtPiece, ArtPieceProps, ArtPiecesProps, SpotlightProps };
