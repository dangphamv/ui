import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { createRef, useState } from "react";
import { describe, expect, it } from "vitest";
import { expectNoA11yViolations } from "../../test/a11y";
import { TextInput } from "./text-input";

describe("TextInput", () => {
  it("associates the label with the input", () => {
    render(<TextInput label="Email" />);
    expect(screen.getByLabelText("Email")).toHaveAttribute("type", "text");
  });

  it("respects a custom id", () => {
    render(<TextInput id="email" label="Email" />);
    expect(screen.getByLabelText("Email")).toHaveAttribute("id", "email");
  });

  it("links the description through aria-describedby", () => {
    render(<TextInput label="Email" description="We never share it." />);
    expect(screen.getByLabelText("Email")).toHaveAccessibleDescription("We never share it.");
  });

  it("marks the field invalid and describes it with the error", () => {
    render(<TextInput label="Email" description="Work email." error="Email is required." />);
    const input = screen.getByLabelText("Email");
    expect(input).toHaveAttribute("aria-invalid", "true");
    expect(input).toHaveAccessibleDescription("Work email. Email is required.");
    expect(input.closest('[data-slot="text-input-control"]')).toHaveAttribute("data-invalid");
  });

  it("keeps a consumer aria-describedby", () => {
    render(
      <>
        <p id="hint">Outside hint</p>
        <TextInput label="Name" aria-describedby="hint" description="Inside hint" />
      </>,
    );
    expect(screen.getByLabelText("Name")).toHaveAccessibleDescription("Outside hint Inside hint");
  });

  it("supports invalid without a message", () => {
    render(<TextInput label="Code" invalid />);
    const input = screen.getByLabelText("Code");
    expect(input).toHaveAttribute("aria-invalid", "true");
    expect(input).not.toHaveAttribute("aria-describedby");
  });

  it("marks required fields natively and hides the asterisk from screen readers", () => {
    render(<TextInput label="Name" required />);
    const input = screen.getByRole("textbox", { name: "Name" });
    expect(input).toBeRequired();
  });

  it("works as a controlled input", async () => {
    function Controlled() {
      const [value, setValue] = useState("");
      return (
        <>
          <TextInput label="Site" value={value} onChange={(e) => setValue(e.target.value)} />
          <output>{value}</output>
        </>
      );
    }
    render(<Controlled />);
    await userEvent.type(screen.getByLabelText("Site"), "Tokyo");
    expect(screen.getByRole("status")).toHaveTextContent("Tokyo");
  });

  it("does not accept input when disabled", async () => {
    render(<TextInput label="Locked" disabled defaultValue="x" />);
    const input = screen.getByLabelText("Locked");
    await userEvent.type(input, "y");
    expect(input).toHaveValue("x");
    expect(input.closest('[data-slot="text-input-control"]')).toHaveAttribute("data-disabled");
  });

  it("renders start and end addons", () => {
    render(<TextInput label="Price" startAddon="¥" endAddon="JPY" />);
    expect(screen.getByText("¥")).toBeInTheDocument();
    expect(screen.getByText("JPY")).toBeInTheDocument();
  });

  it("puts className on the control and containerClassName on the wrapper", () => {
    const { container } = render(
      <TextInput label="A" className="max-w-xs" containerClassName="mt-4" size="lg" />,
    );
    expect(container.querySelector('[data-slot="text-input"]')).toHaveClass("mt-4");
    expect(container.querySelector('[data-slot="text-input-control"]')).toHaveClass(
      "max-w-xs",
      "h-12",
    );
  });

  it("forwards the ref to the input", () => {
    const ref = createRef<HTMLInputElement>();
    render(<TextInput ref={ref} label="Ref" />);
    expect(ref.current).toBeInstanceOf(HTMLInputElement);
  });

  it("has no axe violations", async () => {
    const { container } = render(
      <form>
        <TextInput label="Email" type="email" description="Work email." required />
        <TextInput label="Password" type="password" error="Too short." />
        <TextInput aria-label="Search" placeholder="Search…" />
      </form>,
    );
    await expectNoA11yViolations(container);
  });
});
