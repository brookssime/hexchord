import type { Meta, StoryObj } from '@storybook/react';
import { Header } from './Header';

const meta: Meta<typeof Header> = {
  title: 'Components/Header',
  component: Header,
  parameters: {
    layout: 'fullscreen',
  },
  tags: ['autodocs'],
  argTypes: {
    title: {
      control: 'text',
      description: 'Page title displayed in the header',
    },
    actions: {
      control: false,
      description: 'Action buttons shown in hamburger menu',
    },
    className: {
      control: 'text',
      description: 'Additional CSS classes',
    },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    title: 'My Application',
  },
};

export const WithActions: Story = {
  args: {
    title: 'Dashboard',
    actions: (
      <div className="flex flex-col">
        <button className="px-4 py-2 text-left hover:bg-gray-100 text-gray-700">
          Settings
        </button>
        <button className="px-4 py-2 text-left hover:bg-gray-100 text-gray-700">
          Profile
        </button>
        <button className="px-4 py-2 text-left hover:bg-gray-100 text-gray-700">
          Logout
        </button>
      </div>
    ),
  },
};

export const WithManyActions: Story = {
  args: {
    title: 'Project Manager',
    actions: (
      <div className="flex flex-col">
        <button className="px-4 py-2 text-left hover:bg-gray-100 text-gray-700">
          New Project
        </button>
        <button className="px-4 py-2 text-left hover:bg-gray-100 text-gray-700">
          Import
        </button>
        <button className="px-4 py-2 text-left hover:bg-gray-100 text-gray-700">
          Export
        </button>
        <hr className="my-1 border-gray-200" />
        <button className="px-4 py-2 text-left hover:bg-gray-100 text-gray-700">
          Settings
        </button>
        <button className="px-4 py-2 text-left hover:bg-gray-100 text-gray-700">
          Help
        </button>
        <button className="px-4 py-2 text-left hover:bg-gray-100 text-red-600">
          Delete All
        </button>
      </div>
    ),
  },
};

export const LongTitle: Story = {
  args: {
    title: 'Very Long Application Title That Might Wrap',
    actions: (
      <div className="flex flex-col">
        <button className="px-4 py-2 text-left hover:bg-gray-100 text-gray-700">
          Action 1
        </button>
        <button className="px-4 py-2 text-left hover:bg-gray-100 text-gray-700">
          Action 2
        </button>
      </div>
    ),
  },
};

export const CustomStyling: Story = {
  args: {
    title: 'Custom Header',
    className: 'bg-blue-50 border-blue-200',
    actions: (
      <div className="flex flex-col">
        <button className="px-4 py-2 text-left hover:bg-blue-100 text-blue-700">
          Blue Action
        </button>
      </div>
    ),
  },
};