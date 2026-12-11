import type React from "react";
import { useMemo, useState } from "react";

interface ContributionPost {
  created_at: string | null;
}

interface ContributionGraphProps {
  posts: ContributionPost[];
  selectedDate: string | null;
  onSelectDate: (date: string | null) => void;
}

const DAY_MS = 24 * 60 * 60 * 1000;
const MONTHS = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
];
const WEEKDAYS = ["CN", "T2", "T3", "T4", "T5", "T6", "T7"];

function formatDate(date: Date) {
  return date.toISOString().slice(0, 10);
}

function getContributionLevel(count: number) {
  if (count === 0) return "bg-zinc-800 border-zinc-700";
  if (count === 1) return "bg-green-900 border-green-800";
  if (count <= 3) return "bg-green-800 border-green-700";
  if (count <= 6) return "bg-green-700 border-green-600";
  return "bg-green-600 border-green-500";
}

const ContributionGraph: React.FC<ContributionGraphProps> = ({
  posts,
  selectedDate,
  onSelectDate,
}) => {
  const years = useMemo(
    () => {
      const availableYears = posts
        .map((post) => post.created_at)
        .filter((date): date is string => date !== null)
        .map((date) => Number(date.slice(0, 4)))
        .filter(Number.isInteger);
      if (availableYears.length === 0) return [];

      const firstYear = Math.min(...availableYears);
      const lastYear = Math.max(...availableYears);
      return Array.from(
        { length: lastYear - firstYear + 1 },
        (_, index) => lastYear - index,
      );
    },
    [posts],
  );
  const [selectedYear, setSelectedYear] = useState(
    () => years[0] ?? new Date().getFullYear(),
  );

  const { weeks, monthStarts, total } = useMemo(() => {
    const counts = new Map<string, number>();
    for (const post of posts) {
      if (!post.created_at || Number(post.created_at.slice(0, 4)) !== selectedYear) {
        continue;
      }
      counts.set(post.created_at, (counts.get(post.created_at) ?? 0) + 1);
    }

    const firstDay = new Date(Date.UTC(selectedYear, 0, 1));
    const lastDay = new Date(Date.UTC(selectedYear, 11, 31));
    const calendarStart = new Date(firstDay.getTime() - firstDay.getUTCDay() * DAY_MS);
    const weekCount =
      Math.floor((lastDay.getTime() - calendarStart.getTime()) / (7 * DAY_MS)) +
      1;
    const calendarWeeks = Array.from({ length: weekCount }, (_week, weekIndex) =>
      Array.from({ length: 7 }, (_day, dayIndex) => {
        const date = new Date(
          calendarStart.getTime() + (weekIndex * 7 + dayIndex) * DAY_MS,
        );
        const dateString = formatDate(date);
        const inSelectedYear = date.getUTCFullYear() === selectedYear;
        return {
          date: dateString,
          count: inSelectedYear ? counts.get(dateString) ?? 0 : 0,
          inSelectedYear,
        };
      }),
    );
    const starts = MONTHS.map((month, monthIndex) => ({
      month,
      weekIndex: Math.floor(
        (new Date(Date.UTC(selectedYear, monthIndex, 1)).getTime() -
          calendarStart.getTime()) /
          (7 * DAY_MS),
      ),
    }));

    return {
      weeks: calendarWeeks,
      monthStarts: starts,
      total: [...counts.values()].reduce((sum, count) => sum + count, 0),
    };
  }, [posts, selectedYear]);

  const handleYearChange = (year: number) => {
    setSelectedYear(year);
    onSelectDate(null);
  };

  return (
    <section
      aria-label={`Contribution graph for ${selectedYear}`}
      className="mb-8 rounded-xl border border-zinc-800 bg-zinc-950 p-4"
    >
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <h2 className="text-sm text-gray-300">
          {total} contributions in {selectedYear}
        </h2>
        <label className="flex items-center gap-2 text-sm text-gray-400">
          <span className="sr-only">Chọn năm</span>
          <select
            value={selectedYear}
            onChange={(event) => handleYearChange(Number(event.target.value))}
            className="rounded-md border border-zinc-700 bg-zinc-900 px-2 py-1 text-white focus:border-cyan-500 focus:outline-none"
          >
            {years.map((year) => (
              <option key={year} value={year}>
                {year}
              </option>
            ))}
            {years.length === 0 && <option value={selectedYear}>{selectedYear}</option>}
          </select>
        </label>
      </div>

      <div className="overflow-x-auto pb-2">
        <div className="w-max">
          <div className="grid grid-cols-[2rem_auto]">
            <div aria-hidden="true" />
            <div
              className="grid h-5 gap-x-[3px] text-[10px] text-zinc-500"
              style={{ gridTemplateColumns: `repeat(${weeks.length}, 11px)` }}
            >
              {monthStarts.map(({ month, weekIndex }) => (
                <span key={month} style={{ gridColumnStart: weekIndex + 1 }}>
                  {month}
                </span>
              ))}
            </div>
            <div className="grid grid-rows-7 gap-y-[3px] pr-2 text-[10px] leading-[11px] text-zinc-500">
              {WEEKDAYS.map((day) => (
                <span key={day}>{day}</span>
              ))}
            </div>
            <div
              className="grid grid-flow-col gap-x-[3px]"
              style={{ gridTemplateColumns: `repeat(${weeks.length}, 11px)` }}
            >
              {weeks.map((week, weekIndex) => (
                <div key={weekIndex} className="grid grid-rows-7 gap-y-[3px]">
                  {week.map(({ date, count, inSelectedYear }, dayIndex) =>
                    inSelectedYear ? (
                      <button
                        key={date}
                        type="button"
                        title={`${count} contribution${count === 1 ? "" : "s"} on ${date}`}
                        aria-label={`${count} contribution${count === 1 ? "" : "s"} on ${date}`}
                        aria-pressed={selectedDate === date}
                        onClick={() =>
                          onSelectDate(selectedDate === date ? null : date)
                        }
                        className={`h-[11px] w-[11px] rounded-[2px] border ${getContributionLevel(count)} ${
                          selectedDate === date ? "ring-2 ring-cyan-400 ring-offset-1 ring-offset-black" : ""
                        }`}
                      />
                    ) : (
                      <span key={`${weekIndex}-${dayIndex}`} aria-hidden="true" />
                    ),
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-xs text-zinc-500">
        {selectedDate ? (
          <button
            type="button"
            onClick={() => onSelectDate(null)}
            className="text-cyan-400 hover:text-cyan-300"
          >
            Đang lọc: {selectedDate} · Xóa bộ lọc
          </button>
        ) : (
          <span>Nhấp vào một ngày để lọc bài viết</span>
        )}
        <div className="ml-auto flex items-center gap-1.5" aria-label="Mức độ đóng góp">
          <span>Less</span>
          {[0, 1, 2, 4, 7].map((count) => (
            <span
              key={count}
              aria-hidden="true"
              className={`h-[11px] w-[11px] rounded-[2px] border ${getContributionLevel(count)}`}
            />
          ))}
          <span>More</span>
        </div>
      </div>
    </section>
  );
};

export default ContributionGraph;
