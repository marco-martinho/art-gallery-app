import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router";
import ArtPiecePreview from "./ArtPiecePreview";

const mockArtPiece = {
  imageSource: "/images/starry-night.jpg",
  name: "The Starry Night",
  artist: "Vincent van Gogh",
  slug: "the-starry-night",
  isFavorite: false,
  onToggleFavorite: vi.fn(),
};

// Test 1 — Renders the artwork information

test("renders the artwork image, title and artist", () => {
  render(
    <MemoryRouter>
      <ArtPiecePreview {...mockArtPiece} />
    </MemoryRouter>
  );

  expect(
    screen.getByRole("img", { name: "The Starry Night" })
  ).toBeInTheDocument();

  expect(screen.getByText("The Starry Night")).toBeInTheDocument();
  expect(screen.getByText("Vincent van Gogh")).toBeInTheDocument();
});

// Test 2 — Links to the correct artwork details page

test("links to the correct artwork details page", () => {
  render(
    <MemoryRouter>
      <ArtPiecePreview {...mockArtPiece} />
    </MemoryRouter>
  );

  expect(screen.getByRole("link")).toHaveAttribute(
    "href",
    "/art-pieces/the-starry-night"
  );
});
