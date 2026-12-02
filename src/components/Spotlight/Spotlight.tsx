import "./Spotlight.css";
import { SpotlightProps } from "../../types";

export default function Spotlight({
  artist,
  name,
  imageSource,
}: SpotlightProps) {
  return (
    <>
      <img src={imageSource} alt={name} />
      <p>{artist}</p>
    </>
  );
}
