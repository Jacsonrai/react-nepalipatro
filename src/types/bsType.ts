import bsDates from "../component/nepali-calendar/bs_calendar.json";
type BsCalendarData = {
  [year: string]: {
    [month: string]: {
      days: number;
      startAd: string;
    };
  };
};

export const typedBsDates = bsDates as BsCalendarData;
