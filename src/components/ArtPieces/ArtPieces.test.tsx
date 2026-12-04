import { fireEvent, render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router";
import ArtPieces from "./ArtPieces";

const mockPieces = [
  {
    imageSource: "/images/starry-night.jpg",
    artist: "Vincent van Gogh",
    name: "The Starry Night",
    year: "1889",
    genre: "Post-Impressionism",
    colors: ["#0000ff", "#ffff00"],
    slug: "the-starry-night",
  },
  {
    imageSource: "/images/mona-lisa.jpg",
    artist: "Leonardo da Vinci",
    name: "Mona Lisa",
    year: "1503",
    genre: "Renaissance",
    colors: ["#000000", "#aabbcc"],
    slug: "mona-lisa",
  },
];

const mockArtPieceInfo = [
  {
    slug: "the-starry-night",
    isFavorite: true,
    comments: [],
  },
];

const mockOnToggleFavorite = vi.fn();

// Test 1 — Renders all artworks in the list

test("renders all artworks with their image, title and artist", () => {
  render(
    <MemoryRouter>
      <ArtPieces
        pieces={mockPieces}
        artPieceInfo={mockArtPieceInfo}
        onToggleFavorite={mockOnToggleFavorite}
      />
    </MemoryRouter>
  );

  expect(screen.getAllByRole("listitem")).toHaveLength(2);

  expect(
    screen.getByRole("img", { name: "The Starry Night" })
  ).toBeInTheDocument();

  expect(screen.getByText("Vincent van Gogh")).toBeInTheDocument();

  expect(screen.getByRole("img", { name: "Mona Lisa" })).toBeInTheDocument();

  expect(screen.getByText("Leonardo da Vinci")).toBeInTheDocument();
});

// Test 2 — Passes the correct favourite state and callback

test("displays the correct favourite states and calls the callback", () => {
  render(
    <MemoryRouter>
      <ArtPieces
        pieces={mockPieces}
        artPieceInfo={mockArtPieceInfo}
        onToggleFavorite={mockOnToggleFavorite}
      />
    </MemoryRouter>
  );

  expect(
    screen.getByRole("button", { name: "remove from favorites" })
  ).toBeInTheDocument();

  fireEvent.click(screen.getByRole("button", { name: "add to favorites" }));

  expect(mockOnToggleFavorite).toHaveBeenCalledWith("mona-lisa");
});
