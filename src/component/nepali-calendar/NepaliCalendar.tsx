import { useState } from "react";
import dayjs from "dayjs";
import { typedBsDates } from "../../types/bsType";
import type { NepaliCalendarProps } from "../../types/NepaliCalendarProps";
import { adToBs, bsMonths, toNepaliNumber } from "./data";
import ChevronsLeftIcon from "../icon/leftArrowIcon";
import ChevronsRightIcon from "../icon/rightArrowIcon";

export const NepaliCalendar: React.FC<NepaliCalendarProps> = ({
  calendarType = "BS",
  // year,
  // month,
  events = [],
  onDayClick,
  renderDay,
  classNames = {},
  styles = {},
}) => {
  const isBS = calendarType === "BS";
  const daysInWeek = isBS
    ? ["आइत", "सोम", "मंगल", "बुध", "बिही", "शुक्र", "शनिबार"]
    : ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
  const todayAd = dayjs();
  const todayAdDate = todayAd.format("YYYY-MM-DD");
  const todayBsObj = adToBs(todayAdDate, typedBsDates);
  const todayBs = todayBsObj
    ? `${todayBsObj.bsYear}-${String(todayBsObj.bsMonth).padStart(
        2,
        "0"
      )}-${String(todayBsObj.bsDay).padStart(2, "0")}`
    : null;

  const defaultYear = isBS ? todayBsObj?.bsYear ?? 2080 : todayAd.year();

  const defaultMonth = isBS ? todayBsObj?.bsMonth ?? 1 : todayAd.month() + 1;

  const [currentYear, setCurrentYear] = useState<number>(defaultYear);
  const [currentMonth, setCurrentMonth] = useState<number>(defaultMonth);

  let daysArray: { day: number; date: string; isCurrent: boolean }[] = [];
  let startWeekday = 0;
  let numDays = 0;

  if (isBS) {
    const yearData = typedBsDates[currentYear.toString()];
    const monthData = yearData?.[currentMonth.toString()];

    if (!monthData) {
      return (
        <div>
          Invalid BS date: {currentYear}-{currentMonth}
        </div>
      );
    }

    numDays = monthData.days;
    startWeekday = dayjs(monthData.startAd).day();
    const totalGridCells = Math.ceil((startWeekday + numDays) / 7) * 7;

    const prevMonth = currentMonth === 1 ? 12 : currentMonth - 1;
    const prevYear = currentMonth === 1 ? currentYear - 1 : currentYear;
    const nextMonth = currentMonth === 12 ? 1 : currentMonth + 1;
    const nextYear = currentMonth === 12 ? currentYear + 1 : currentYear;

    const prevMonthDays =
      typedBsDates[prevYear.toString()]?.[prevMonth.toString()]?.days ?? 0;

    daysArray = [...Array(totalGridCells)].map((_, i) => {
      const dayNumber = i - startWeekday + 1;

      if (dayNumber <= 0) {
        const prevDay = prevMonthDays + dayNumber;
        const date = `${prevYear}-${String(prevMonth).padStart(
          2,
          "0"
        )}-${String(prevDay).padStart(2, "0")}`;
        return { day: prevDay, date, isCurrent: false };
      }

      if (dayNumber > numDays) {
        const nextDay = dayNumber - numDays;
        const date = `${nextYear}-${String(nextMonth).padStart(
          2,
          "0"
        )}-${String(nextDay).padStart(2, "0")}`;
        return { day: nextDay, date, isCurrent: false };
      }

      const date = `${currentYear}-${String(currentMonth).padStart(
        2,
        "0"
      )}-${String(dayNumber).padStart(2, "0")}`;
      return { day: dayNumber, date, isCurrent: true };
    });
  } else {
    const adDate = dayjs(
      `${currentYear}-${String(currentMonth).padStart(2, "0")}-01`
    );
    numDays = adDate.daysInMonth();
    startWeekday = adDate.day();
    const totalGridCells = Math.ceil((startWeekday + numDays) / 7) * 7;

    const prev = adDate.subtract(1, "month");
    const next = adDate.add(1, "month");
    const prevMonthDays = prev.daysInMonth();

    daysArray = [...Array(totalGridCells)].map((_, i) => {
      const dayNumber = i - startWeekday + 1;

      if (dayNumber <= 0) {
        const date = prev
          .set("date", prevMonthDays + dayNumber)
          .format("YYYY-MM-DD");
        return { day: prevMonthDays + dayNumber, date, isCurrent: false };
      }

      if (dayNumber > numDays) {
        const date = next.set("date", dayNumber - numDays).format("YYYY-MM-DD");
        return { day: dayNumber - numDays, date, isCurrent: false };
      }

      const date = adDate.set("date", dayNumber).format("YYYY-MM-DD");
      return { day: dayNumber, date, isCurrent: true };
    });
  }

  const handlePrevious = () => {
    if (currentMonth === 1) {
      setCurrentMonth(12);
      setCurrentYear(currentYear - 1);
    } else {
      setCurrentMonth(currentMonth - 1);
    }
  };

  const handleNext = () => {
    if (currentMonth === 12) {
      setCurrentMonth(1);
      setCurrentYear(currentYear + 1);
    } else {
      setCurrentMonth(currentMonth + 1);
    }
  };

  return (
    <div
      className={` bg-white border w-full flex flex-col ${
        classNames.root || ""
      }`}
      style={styles.root}
    >
      {/* Header with Selectors */}
      <div
        className={`flex justify-center gap-2 items-center px-2 py-3  ${
          classNames.header || "bg-gray-50"
        }`}
        style={styles.header}
      >
        <button
          onClick={handlePrevious}
          className={`text-sm px-2 py-1 bg-transparent rounded ${
            classNames.button || ""
          }`}
        >
          <ChevronsLeftIcon />
        </button>

        <div className="flex gap-2 items-center">
          <select
            className={`text-sm  rounded px-1 py-0.5 ${
              classNames.select || ""
            }`}
            value={currentMonth}
            onChange={(e) => setCurrentMonth(Number(e.target.value))}
          >
            {isBS
              ? bsMonths.map((name, idx) => (
                  <option key={idx} value={idx + 1}>
                    {name}
                  </option>
                ))
              : Array.from({ length: 12 }).map((_, idx) => (
                  <option key={idx} value={idx + 1}>
                    {dayjs().month(idx).format("MMMM")}
                  </option>
                ))}
          </select>

          <select
            className={`text-sm  rounded px-1 py-0.5 ${
              classNames.select || ""
            }`}
            value={currentYear}
            onChange={(e) => setCurrentYear(Number(e.target.value))}
          >
            {(isBS
              ? Object.keys(typedBsDates)
              : Array.from({ length: 100 }, (_, i) => 1970 + i)
            ).map((y) => (
              <option key={y} value={y}>
                {isBS ? toNepaliNumber(y) : y}
              </option>
            ))}
          </select>
        </div>

        <button
          onClick={handleNext}
          className={`text-sm px-2 py-1 bg-transparent rounded ${
            classNames.button || ""
          }`}
        >
          <ChevronsRightIcon />
        </button>
      </div>

      {/* Week Headers */}
      <div
        className={`grid grid-cols-7 border-t border-l font-semibold text-gray-700 text-center ${
          classNames.weekRow || ""
        }`}
      >
        {daysInWeek.map((d) => (
          <div
            key={d}
            className="py-2 text-lg  font-light  border-r border-gray-200"
          >
            {d}
          </div>
        ))}
      </div>

      {/* Calendar Grid */}
      <div
        className="grid gap-0.5 border-t"
        style={{
          gridTemplateColumns: "repeat(7, minmax(0, 1fr))",
          ...styles.grid,
        }}
      >
        {daysArray.map(({ day, date, isCurrent }, i) => {
          const isToday = date === (isBS ? todayBs : todayAdDate);
          const hasEvent = events.some((e) => {
            const eventDateInBS = isBS ? adToBs(e.date, typedBsDates) : null;
            const bsFormatted =
              eventDateInBS &&
              `${eventDateInBS.bsYear}-${String(eventDateInBS.bsMonth).padStart(
                2,
                "0"
              )}-${String(eventDateInBS.bsDay).padStart(2, "0")}`;
            return isBS ? bsFormatted === date : e.date === date;
          });

          return (
            <div
              key={i}
              onClick={() => {
                const eventForDate = events.find((e) => {
                  const eventDateInBS = isBS
                    ? adToBs(e.date, typedBsDates)
                    : null;
                  const bsFormatted =
                    eventDateInBS &&
                    `${eventDateInBS.bsYear}-${String(
                      eventDateInBS.bsMonth
                    ).padStart(2, "0")}-${String(eventDateInBS.bsDay).padStart(
                      2,
                      "0"
                    )}`;
                  return isBS ? bsFormatted === date : e.date === date;
                });
                onDayClick?.({ date, event: eventForDate || null });
              }}
              className={`
                aspect-square border-l border-b
                text-xs text-center p-0.5 transition
                flex flex-col items-center justify-center
                ${
                  isToday
                    ? classNames.dayCellToday ||
                      "bg-sky-950 text-white font-semibold"
                    : ""
                }
                ${
                  isCurrent
                    ? classNames.dayCell || "cursor-pointer hover:bg-blue-50"
                    : "bg-slate-50 text-gray-300 cursor-pointer"
                }
              `}
            >
              <div className="font-light leading-tight text-[clamp(0.8rem,4vw,1.5rem)]">
                {renderDay ? renderDay(date) : isBS ? toNepaliNumber(day) : day}
              </div>

              {isCurrent && hasEvent && (
                <div
                  className={`mt-1 w-1.5 h-1.5 rounded-full ${
                    classNames.dayCellEventDot || "bg-red-500"
                  }`}
                />
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};
