import { render, screen } from "@testing-library/react";
import App, { preloadPage } from "./App";
import { matching } from "./components/projectUtils";

test("the menu ends with Skribly and the home page introduces the owner", async () => {
  await preloadPage("/");
  render(<App />);
  expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent("Dawid Olko");
  const items = document.querySelectorAll(".nav__list > li a[href]");
  expect(items[items.length - 1]).toHaveAttribute("href", "https://skribly.pl/");
});

test("a technology finds the projects that list it under another name", () => {
  const projects = [{ stack: ["Vue"] }, { stack: ["Vue.js"] }, { stack: ["React"] }];
  expect(matching(projects, "Vue.js")).toHaveLength(2);
});
