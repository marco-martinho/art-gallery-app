import { fireEvent, render, screen } from "@testing-library/react";
import { MemoryRouter, Routes, Route } from "react-router";
import ArtPieceDetails from "./ArtPieceDetails";

const mockPiece = {
  imageSource: "/starry-night.jpg",
  artist: "Vincent van Gogh",
  name: "The Starry Night",
  year: "1889",
  genre: "Post-Impressionism",
  colors: ["#172554", "#FACC15"],
  slug: "the-starry-night",
};

const mockArtPieceInfo = [
  {
    slug: "the-starry-night",
    isFavorite: true,
    comments: [],
  },
];

// Test 1 — Renders all artwork details and navigation links

test("renders artwork details and navigation links", () => {
  render(
    <MemoryRouter initialEntries={["/art-pieces/the-starry-night"]}>
      <Routes>
        <Route
          path="/art-pieces/:slug"
          element={
            <ArtPieceDetails
              pieces={[mockPiece]}
              artPieceInfo={mockArtPieceInfo}
              onToggleFavorite={vi.fn()}
              onAddComment={vi.fn()}
            />
          }
        />
      </Routes>
    </MemoryRouter>
  );

  expect(
    screen.getByRole("heading", { name: "The Starry Night" })
  ).toBeInTheDocument();

  expect(screen.getByAltText("The Starry Night")).toBeInTheDocument();
  expect(screen.getByText("Vincent van Gogh")).toBeInTheDocument();
  expect(screen.getByText("1889")).toBeInTheDocument();
  expect(screen.getByText("Post-Impressionism")).toBeInTheDocument();

  expect(screen.getByRole("link", { name: "Back to period" })).toHaveAttribute(
    "href",
    "/art-periods/modern-art"
  );

  expect(screen.getByRole("link", { name: "Back to Gallery" })).toHaveAttribute(
    "href",
    "/art-pieces"
  );
});

// Test 2 — Handles favorite and comment interactions

test("handles favorite and comment interactions", () => {
  const mockOnToggleFavorite = vi.fn();
  const mockOnAddComment = vi.fn();

  render(
    <MemoryRouter initialEntries={["/art-pieces/the-starry-night"]}>
      <Routes>
        <Route
          path="/art-pieces/:slug"
          element={
            <ArtPieceDetails
              pieces={[mockPiece]}
              artPieceInfo={mockArtPieceInfo}
              onToggleFavorite={mockOnToggleFavorite}
              onAddComment={mockOnAddComment}
            />
          }
        />
      </Routes>
    </MemoryRouter>
  );

  fireEvent.click(
    screen.getByRole("button", { name: "remove from favorites" })
  );

  expect(mockOnToggleFavorite).toHaveBeenCalledWith("the-starry-night");

  fireEvent.change(screen.getByRole("textbox", { name: "Your comment" }), {
    target: { value: "A beautiful painting" },
  });

  fireEvent.click(screen.getByRole("button", { name: "Add comment" }));

  expect(mockOnAddComment).toHaveBeenCalledWith(
    "the-starry-night",
    "A beautiful painting"
  );
});
