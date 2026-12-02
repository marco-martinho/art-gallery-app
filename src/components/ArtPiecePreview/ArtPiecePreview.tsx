import "./ArtPiecePreview.css";
import { ArtPieceProps } from "../../types";

export default function ArtPiecePreview({
  imageSource,
  name,
  artist,
}: ArtPieceProps) {
  return (
    <>
      <img src={imageSource} alt={name} />
      <p>{name}</p>
      <p>{artist}</p>
    </>
  );
}
