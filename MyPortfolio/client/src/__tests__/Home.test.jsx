import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { describe, it, expect } from "vitest";
import Home from "../pages/Home.jsx";

describe("Home Page", () => {
  it("renders the portfolio greeting and mission statement", () => {
    render(
      <MemoryRouter>
        <Home />
      </MemoryRouter>
    );

    expect(
      screen.getByRole("heading", { name: /Hi, I'm Fahir Sarvar/i })
    ).toBeInTheDocument();
    expect(
      screen.getByText(/My mission is to build clean, useful software/i)
    ).toBeInTheDocument();
  });

  it("renders a navigation button linking to the About page", () => {
    render(
      <MemoryRouter>
        <Home />
      </MemoryRouter>
    );

    const aboutLink = screen.getByRole("link", {
      name: /Learn more about me/i,
    });
    expect(aboutLink).toBeInTheDocument();
    expect(aboutLink).toHaveAttribute("href", "/about");
  });
});
