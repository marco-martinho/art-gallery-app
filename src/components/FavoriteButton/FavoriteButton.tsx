import "./FavoriteButton.css";
import { Heart } from "lucide-react";
import type { FavoriteButtonProps } from "../../types";

export default function FavoriteButton({
  isFavorite,
  onToggleFavorite,
}: FavoriteButtonProps) {
  return (
    <button
      className="favorite-button"
      onClick={onToggleFavorite}
      aria-label={isFavorite ? "remove from favorites" : "add to favorites"}
    >
      <Heart
        fill={isFavorite ? "red" : "none"}
        stroke={isFavorite ? "red" : "currentColor"}
      />
    </button>
  );
}
