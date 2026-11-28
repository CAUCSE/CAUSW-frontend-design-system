import type { Meta, StoryObj } from '@storybook/react';
import { expect, fn, userEvent, within } from '@storybook/test';
import { useState } from 'react';
import { CTAButton } from '../CTAButton';
import { Dialog } from '../Dialog';
import { Field } from '../Field';
import { DatePicker } from './DatePicker';

const meta = {
  title: 'Components/DatePicker',
  component: DatePicker,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  args: {
    className: 'w-[22rem]',
    placeholder: '날짜를 선택하세요',
  },
} satisfies Meta<typeof DatePicker>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const WithDefaultValue: Story = {
  args: {
    defaultValue: new Date(2026, 1, 7),
    onValueChange: fn(),
  },
  play: async ({ args, canvasElement }) => {
    const canvas = within(canvasElement);
    await userEvent.click(canvas.getByRole('button', { name: '2026.02.07' }));

    const body = within(canvasElement.ownerDocument.body);
    const calendar = await body.findByRole('menu');
    await userEvent.click(within(calendar).getByText('8', { exact: true }));

    await expect(args.onValueChange).toHaveBeenCalledWith(new Date(2026, 1, 8));
    await expect(
      canvas.getByRole('button', { name: '2026.02.08' }),
    ).toBeVisible();
  },
};

export const Controlled: Story = {
  render: (args) => {
    const [value, setValue] = useState<Date | undefined>(new Date(2026, 1, 7));
    return (
      <DatePicker
        {...args}
        value={value}
        onValueChange={(date) => {
          setValue(date);
          console.log(date);
        }}
      />
    );
  },
};

export const Disabled: Story = {
  args: {
    disabled: true,
    defaultValue: new Date(2026, 1, 7),
  },
};

export const Error: Story = {
  args: {
    error: true,
  },
};

export const WithFieldError: Story = {
  render: (args) => (
    <Field error>
      <Field.Label>날짜</Field.Label>
      <DatePicker {...args} />
      <Field.ErrorDescription>
        올바른 날짜를 선택해주세요.
      </Field.ErrorDescription>
    </Field>
  ),
};

export const InDialog: Story = {
  render: (args) => (
    <Dialog>
      <Dialog.Trigger asChild>
        <CTAButton>날짜 선택 열기</CTAButton>
      </Dialog.Trigger>
      <Dialog.Content maxWidth={420}>
        <div className="space-y-4">
          <DatePicker {...args} className="w-full" />
        </div>
      </Dialog.Content>
    </Dialog>
  ),
};
