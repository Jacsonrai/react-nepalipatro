// src/utils/NepaliDateConverter.ts
import dayjs from "dayjs";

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
  return null; // Out of range
}

export function bsToAd(
  bsYear: number,
  bsMonth: number,
  bsDay: number,
  bsData: BsDates
): string | null {
  const yearData = bsData[bsYear.toString()];
  if (!yearData) return null;

  const monthData = yearData[bsMonth.toString()];
  if (!monthData || !monthData.startAd) return null;

  const startAdDate = dayjs(monthData.startAd);
  const adDate = startAdDate.add(bsDay - 1, "day");
  return adDate.format("YYYY-MM-DD");
}

export const NepaliDateConverter = {
  adToBs,
  bsToAd,
};
