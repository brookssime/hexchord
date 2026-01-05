import type { Meta, StoryObj } from '@storybook/react';
import { ColorPicker } from './ColorPicker';

const meta: Meta<typeof ColorPicker> = {
  title: 'Components/ColorPicker',
  component: ColorPicker,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    initialColor: {
      control: 'color',
      description: 'Initial color value',
    },
    onChange: {
      action: 'color-changed',
      description: 'Callback fired when color changes',
    },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    initialColor: '#000000',
  },
};

export const RedInitial: Story = {
  args: {
    initialColor: '#FF0000',
  },
};

export const BlueInitial: Story = {
  args: {
    initialColor: '#0066CC',
  },
};

export const GreenInitial: Story = {
  args: {
    initialColor: '#00AA00',
  },
};

export const CustomInitial: Story = {
  args: {
    initialColor: '#FF6B35',
  },
};