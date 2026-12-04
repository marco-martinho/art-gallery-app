import { fireEvent, render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router";
import Spotlight from "./Spotlight";

const mockArtPiece = {
  imageSource: "/images/starry-night.jpg",
  artist: "Vincent van Gogh",
  name: "The Starry Night",
  year: "1889",
  genre: "Post-Impressionism",
  colors: ["#0000ff", "#ffff00"],
  slug: "the-starry-night",
};

const mockArtPieceInfo = [
  {
    slug: "the-starry-night",
    isFavorite: true,
    comments: [],
  },
];

const mockOnToggleFavorite = vi.fn();

// Test 1 — Renders all artwork information

test("renders the artwork image, title and artist", () => {
  render(
    <MemoryRouter>
      <Spotlight
        pieces={[mockArtPiece]}
        artPieceInfo={mockArtPieceInfo}
        onToggleFavorite={mockOnToggleFavorite}
      />
    </MemoryRouter>
  );

  expect(
    screen.getByRole("img", { name: "The Starry Night" })
  ).toBeInTheDocument();

  expect(screen.getByText("The Starry Night")).toBeInTheDocument();
  expect(screen.getByText("Vincent van Gogh")).toBeInTheDocument();
});

// Test 2 — Toggles the artwork favourite

test("calls onToggleFavorite with the artwork slug", () => {
  render(
    <MemoryRouter>
      <Spotlight
        pieces={[mockArtPiece]}
        artPieceInfo={mockArtPieceInfo}
        onToggleFavorite={mockOnToggleFavorite}
      />
    </MemoryRouter>
  );

  fireEvent.click(
    screen.getByRole("button", { name: "remove from favorites" })
  );

  expect(mockOnToggleFavorite).toHaveBeenCalledWith("the-starry-night");
});
