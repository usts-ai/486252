import React from "react";
import { render, screen } from "@testing-library/react";
import App from "./App";

test("affiche le tableau de bord", () => {
  render(<App />);
  const title = screen.getByText(/tableau de bord/i);
  expect(title).toBeInTheDocument();
});
