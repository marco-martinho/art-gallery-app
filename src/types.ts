type ArtPiece = {
  imageSource: string;
  artist: string;
  name: string;
  slug: string;
};

type ArtPieceProps = {
  image: string;
  name: string;
  artist: string;
};

export type { ArtPiece, ArtPieceProps };
