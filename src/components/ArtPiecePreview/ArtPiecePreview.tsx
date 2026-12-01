import "./ArtPiecePreview.css";
import { ArtPieceProps } from "../../types";

export default function ArtPiecePreview({
  image,
  name,
  artist,
}: ArtPieceProps) {
  return (
    <>
      <img src={image} alt={name} />
      <p>{name}</p>
      <p>{artist}</p>
    </>
  );
}
