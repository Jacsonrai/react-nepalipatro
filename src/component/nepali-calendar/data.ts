import dayjs from "dayjs";
import isSameOrBefore from "dayjs/plugin/isSameOrBefore";
import { typedBsDates } from "../../types/bsType";

import isSameOrAfter from "dayjs/plugin/isSameOrAfter";
dayjs.extend(isSameOrAfter);
dayjs.extend(isSameOrBefore);
export const bsMonths: string[] = [
  "बैशाख",
  "जेष्ठ",
  "आषाढ",
  "श्रावण",
  "भाद्र",
  "आश्विन",
  "कार्तिक",
  "मंसिर",
  "पौष",
  "माघ",
  "फाल्गुण",
  "चैत्र",
];

export const bsDays: string[] = [
  "आइत",
  "सोम",
  "मंगल",
  "बुध",
  "बिही",
  "शुक्र",
  "शनि",
];

type BsMonthData = { days: number; startAd: string };
type BsYearData = Record<string, BsMonthData>;
type BsDates = Record<string, BsYearData>;

export function adToBs(adDateStr: string, bsData: BsDates) {
  const adDate = dayjs(adDateStr);
  const years = Object.keys(bsData).sort();

  for (let i = 0; i < years.length; i++) {
    const year = years[i];
    const months = Object.keys(bsData[year]).sort((a, b) => +a - +b);

    for (let j = 0; j < months.length; j++) {
      const month = months[j];
      const currMonthData = bsData[year][month];
      if (!currMonthData || !currMonthData.startAd) continue;
      const currStartAd = dayjs(currMonthData.startAd);

      let nextStartAd: dayjs.Dayjs | null = null;
      if (j + 1 < months.length) {
        const nextMonthData = bsData[year][months[j + 1]];
        if (nextMonthData && nextMonthData.startAd) {
          nextStartAd = dayjs(nextMonthData.startAd);
        }
      } else if (i + 1 < years.length) {
        const nextYear = years[i + 1];
        const nextYearMonth1 = bsData[nextYear]?.["1"];
        if (nextYearMonth1 && nextYearMonth1.startAd) {
          nextStartAd = dayjs(nextYearMonth1.startAd);
        }
      }

      if (
        (adDate.isSame(currStartAd) || adDate.isAfter(currStartAd)) &&
        (!nextStartAd || adDate.isBefore(nextStartAd))
      ) {
        const diffDays = adDate.diff(currStartAd, "day");
        const bsDay = 1 + diffDays;
        return {
          bsYear: Number(year),
          bsMonth: Number(month),
          bsDay,
        };
      }
    }
  }

  return null; // Not found
}
export function adYearMonthToBsYearMonth(
  adYear: number,
  adMonth: number,
  bsData: any
) {
  // Compose AD date string with day = 1
  const adDateStr = `${adYear}-${adMonth.toString().padStart(2, "0")}-01`;
  const adDate = dayjs(adDateStr);

  const years = Object.keys(bsData).sort();

  for (let i = 0; i < years.length; i++) {
    const year = years[i];
    const months = Object.keys(bsData[year]).sort((a, b) => +a - +b);

    for (let j = 0; j < months.length; j++) {
      const month = months[j];
      const currMonthData = bsData[year][month];
      const currStartAd = dayjs(currMonthData.startAd);

      let nextStartAd: dayjs.Dayjs | null = null;
      if (j + 1 < months.length) {
        nextStartAd = dayjs(bsData[year][months[j + 1]].startAd);
      } else if (i + 1 < years.length) {
        const nextYear = years[i + 1];
        nextStartAd = dayjs(bsData[nextYear]["1"].startAd);
      }

      if (
        (adDate.isSame(currStartAd) || adDate.isAfter(currStartAd)) &&
        (!nextStartAd || adDate.isBefore(nextStartAd))
      ) {
        return {
          bsYear: Number(year),
          bsMonth: Number(month),
        };
      }
    }
  }

  return null;
}
export function toNepaliNumber(num: number | string): string {
  const nepaliDigits = ["०", "१", "२", "३", "४", "५", "६", "७", "८", "९"];
  return num
    .toString()
    .split("")
    .map((digit) => (/\d/.test(digit) ? nepaliDigits[+digit] : digit))
    .join("");
}
