import { describe, expect, it } from "vitest";
import { screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { renderApp } from "./renderApp";

describe("theme", () => {
  it("toggles between dark and light and remembers the choice", async () => {
    const user = userEvent.setup();
    document.documentElement.dataset.theme = "dark";
    renderApp("/");
    await screen.findAllByRole("heading", { level: 1 });
    await user.click(screen.getByRole("button", { name: "Switch to light theme" }));
    expect(document.documentElement.dataset.theme).toBe("light");
    expect(localStorage.getItem("dtz-theme")).toBe("light");
    await user.click(screen.getByRole("button", { name: "Switch to dark theme" }));
    expect(document.documentElement.dataset.theme).toBe("dark");
  });

  it("shows no decorative numbering in the hero or demo cards", async () => {
    renderApp("/");
    await screen.findAllByRole("heading", { level: 1 });
    expect(document.querySelector("main").textContent).not.toMatch(/\b0[1-9]\b/);
    expect(document.querySelector("main").textContent).not.toMatch(/Step \d/);
  });
});
