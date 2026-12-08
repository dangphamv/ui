import type { Meta, StoryObj } from "@storybook/react-vite";
import { Eye, EyeOff, Search } from "lucide-react";
import { useState } from "react";
import { Button } from "../button";
import { TextInput } from "./text-input";

const meta = {
  title: "Components/TextInput",
  component: TextInput,
  args: { label: "Project name", placeholder: "e.g. Shibuya office renovation" },
  argTypes: {
    size: { control: "inline-radio", options: ["sm", "md", "lg"] },
  },
  decorators: [(Story) => <div className="w-80"><Story /></div>],
} satisfies Meta<typeof TextInput>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const WithDescription: Story = {
  args: { description: "Shown to everyone invited to the project." },
};

export const WithError: Story = {
  args: { required: true, defaultValue: "", error: "Project name is required." },
};

export const Disabled: Story = {
  args: { disabled: true, defaultValue: "Archived project" },
};

export const Sizes: Story = {
  render: (args) => (
    <div className="grid gap-4">
      <TextInput {...args} size="sm" label="Small" />
      <TextInput {...args} size="md" label="Medium" />
      <TextInput {...args} size="lg" label="Large" />
    </div>
  ),
};

export const Addons: Story = {
  render: () => (
    <div className="grid gap-4">
      <TextInput label="Search" startAddon={<Search />} placeholder="Search sites…" />
      <TextInput label="Budget" type="number" startAddon="¥" endAddon="JPY" />
      <TextInput label="Website" startAddon="https://" placeholder="example.com" />
    </div>
  ),
};

export const PasswordToggle: Story = {
  render: () => {
    const [visible, setVisible] = useState(false);
    return (
      <TextInput
        label="Password"
        type={visible ? "text" : "password"}
        autoComplete="current-password"
        className="pe-1"
        endAddon={
          <Button
            variant="ghost"
            size="icon"
            className="size-8"
            aria-label={visible ? "Hide password" : "Show password"}
            aria-pressed={visible}
            onClick={() => setVisible((v) => !v)}
          >
            {visible ? <EyeOff /> : <Eye />}
          </Button>
        }
      />
    );
  },
};

export const InAForm: Story = {
  render: () => {
    const [error, setError] = useState<string>();
    return (
      <form
        noValidate
        className="grid gap-4"
        onSubmit={(e) => {
          e.preventDefault();
          const email = new FormData(e.currentTarget).get("email");
          setError(email ? undefined : "Email is required.");
        }}
      >
        <TextInput name="email" type="email" label="Email" required error={error} />
        <Button type="submit">Invite</Button>
      </form>
    );
  },
};
