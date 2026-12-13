import { describe, expect, it } from "vitest";
import { screen } from "@testing-library/react";
import { renderApp } from "./renderApp";

describe("site design", () => {
  it("is dark-only, with no theme switch", async () => {
    renderApp("/");
    await screen.findAllByRole("heading", { level: 1 });
    expect(screen.queryByRole("button", { name: /switch to (light|dark) theme/i })).toBeNull();
  });

  it("shows no decorative numbering in the hero or demo cards", async () => {
    renderApp("/");
    await screen.findAllByRole("heading", { level: 1 });
    expect(document.querySelector("main").textContent).not.toMatch(/\b0[1-9]\b/);
    expect(document.querySelector("main").textContent).not.toMatch(/Step \d/);
  });
});
