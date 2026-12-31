// @vitest-environment jsdom
import { afterEach, expect, test, vi } from "vitest";
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { ThemeProvider } from "next-themes";
import Home from "../src/app/page";

afterEach(cleanup);

test("apresenta a marca e o perfil da assessoria", () => {
  render(<Home />);
  expect(screen.getByRole("heading").textContent).toBe("Dalla Treinador");
  expect(screen.getByRole("link").getAttribute("href")).toBe(
    "https://www.instagram.com/dalla.treinador/",
  );
});

test("alterna os temas e salva a escolha", () => {
  vi.stubGlobal("matchMedia", () => ({
    matches: false,
    addListener() {},
    removeListener() {},
  }));
  render(
    <ThemeProvider defaultTheme="light">
      <Home />
    </ThemeProvider>,
  );
  const button = screen.getByRole("button", { name: /Alternar tema/ });
  for (const theme of ["dark", "light"]) {
    fireEvent.click(button);
    expect(document.documentElement.dataset.theme).toBe(theme);
    expect(localStorage.getItem("theme")).toBe(theme);
  }
  vi.unstubAllGlobals();
});
