/*
 * The page as a whole: it renders, and its bar leads to Skribly with the mark
 * drawn in the page, which the hover of style.css needs.
 */
import { render, screen } from "@testing-library/react";
import App from "./App";

test("the bar links to Skribly with the mark drawn in the page", () => {
  render(<App />);
  const [link] = screen.getAllByRole("link", { name: "Skribly (opens in a new tab)", hidden: true });
  expect(link).toHaveAttribute("href", "https://skribly.pl/");
  expect(link).toHaveClass("skribly-host");
  // eslint-disable-next-line testing-library/no-node-access
  expect(link.querySelectorAll(".skribly-mark rect")).toHaveLength(4);
});
