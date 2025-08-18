import { render, screen } from "@testing-library/react";
import { JSONViewer } from ".";

describe("JSONViewer", () => {
  it("renders JSON data correctly", () => {
    const testData = { name: "Alice", age: 30, nested: { valid: true } };

    render(<JSONViewer data={testData} />);

    const preElement = screen.getByText((content, element) => {
      return content.includes('"name": "Alice"') && element?.tagName.toLowerCase() === "pre";
    });

    expect(preElement).toBeInTheDocument();
    expect(preElement.textContent).toContain('"nested": {');
    expect(preElement.textContent).toContain("true");
  });

  it("renders arrays correctly", () => {
    const testData = [1, 2, { a: "b" }];
    render(<JSONViewer data={testData} />);

    const preElement = screen.getByText((content) => content.includes('"a": "b"'));
    expect(preElement).toBeInTheDocument();
  });
});
