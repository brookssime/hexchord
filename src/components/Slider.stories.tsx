import type { Meta, StoryObj } from "@storybook/react";
import { useState } from "react";
import { Slider } from "./Slider";

const meta: Meta<typeof Slider> = {
  title: "Components/Slider",
  component: Slider,
  parameters: {
    layout: "centered",
  },
  tags: ["autodocs"],
  argTypes: {
    value: {
      control: { type: "range", min: 0, max: 10, step: 1 },
      description: "Current slider value (0-10)",
    },
    onChange: {
      action: "changed",
      description: "Callback function when value changes",
    },
    className: {
      control: "text",
      description: "Additional CSS classes",
    },
    disabled: {
      control: "boolean",
      description: "Whether the slider is disabled",
    },
    label: {
      control: "text",
      description: "Optional label for the slider",
    },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

const SliderWithState = (args: any) => {
  const [value, setValue] = useState(args.value || 5);

  return (
    <Slider
      className="text-black"
      {...args}
      value={value}
      onChange={(newValue) => {
        setValue(newValue);
        args.onChange?.(newValue);
      }}
    />
  );
};

export const Default: Story = {
  render: SliderWithState,
  args: {
    value: 5,
  },
};

export const WithLabel: Story = {
  render: SliderWithState,
  args: {
    value: 3,
    label: "Volume Level",
  },
};

export const Disabled: Story = {
  render: SliderWithState,
  args: {
    value: 7,
    label: "Disabled Slider",
    disabled: true,
  },
};

export const MinValue: Story = {
  render: SliderWithState,
  args: {
    value: 0,
    label: "Minimum Value",
  },
};

export const MaxValue: Story = {
  render: SliderWithState,
  args: {
    value: 10,
    label: "Maximum Value",
  },
};

export const CustomStyling: Story = {
  render: SliderWithState,
  args: {
    value: 6,
    label: "Custom Styled Slider",
    className: "p-4 bg-gray-50 rounded-lg border",
  },
};

export const Step: Story = {
  render: SliderWithState,
  args: {
    value: 4,
    step: 0.1,
    label: "Slider with decimal step",
  },
};
