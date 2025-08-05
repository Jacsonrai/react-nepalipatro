import type { Meta, StoryObj } from "@storybook/react";
import { NepaliCalendar } from "../component/nepali-calendar/NepaliCalendar";

const placeholderEvents = [
  { id: 1, date: "2025-08-04", title: "Placeholder Event AD" },
  { id: 2, date: "2082-04-20", title: "Placeholder Event BS" },
];

const meta: Meta<typeof NepaliCalendar> = {
  title: "Components/NepaliCalendar",
  component: NepaliCalendar,
  tags: ["autodocs"],
  argTypes: {
    calendarType: {
      control: { type: "radio" },
      options: ["AD", "BS"],
      description: "Choose calendar type",
    },
    //     year: {
    //       control: "number",
    //       description: "Year to display",
    //       defaultValue: 2080,
    //     },
    //     month: {
    //       control: { type: "range", min: 1, max: 12, step: 1 },
    //       description: "Month to display",
    //       defaultValue: 1,
    //     },
    events: {
      control: "object",
      description: "Events to display on calendar",
      defaultValue: placeholderEvents,
    },
    classNames: {
      control: "object",
      description: "Custom CSS class names for calendar parts",
      defaultValue: {
        root: "",
        header: "",
        dayCell: "",
        dayCellToday: "",
        dayCellEventDot: "",
      },
    },
    styles: {
      control: "object",
      description: "Inline styles for calendar parts",
      defaultValue: {
        root: {},
        header: {},
        grid: {},
        dayCell: {},
      },
    },
  },
  args: {
    calendarType: "BS",
    events: placeholderEvents,
    onDayClick: (data) => {
      alert("Day clicked:" + JSON.stringify(data));
    },
    classNames: {
      root: "",
      header: "",
      dayCell: "",
      dayCellToday: "",
      dayCellEventDot: "",
    },
    styles: {
      root: {},
      header: {},
      grid: {},
    },
  },
};

export default meta;
type Story = StoryObj<typeof NepaliCalendar>;

export const ControlledCalendar: Story = {
  args: {
    classNames: {
      "root": "backgroud:red",
      "header": "",
      "dayCell": "",
      "dayCellToday": "",
      "dayCellEventDot": ""
    }
  },

  render: (args) => {
    return (
      <div style={{ height: "600px", maxWidth: "420px", margin: "auto" }}>
        <NepaliCalendar
          {...args}
          classNames={
            {
              // root: "h-[500px] max-w-[400px]",
              // header: "bg-gradient-to-r from-pink-500 to-yellow-500",
              // dayCellToday: "bg-green-600 text-white",
              // dayCell: "hover:bg-yellow-100",
              // dayCellEventDot: "bg-blue-500",
            }
          }
        />
      </div>
    );
  }
};
