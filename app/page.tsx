"use client";

import React, { useState, useEffect, useMemo } from "react";
import {
  format,
  addMonths,
  subMonths,
  startOfMonth,
  endOfMonth,
  startOfWeek,
  endOfWeek,
  isSameMonth,
  isSameDay,
  isWithinInterval,
  eachDayOfInterval,
} from "date-fns";

import {
  ChevronLeft,
  ChevronRight,
  CalendarDays,
  XCircle,
} from "lucide-react";

// 🇮🇳 Indian Holidays
const HOLIDAYS: Record<string, string> = {
  "20260126": "Republic Day",
  "20260314": "Holi",
  "20260815": "Independence Day",
  "20261002": "Gandhi Jayanti",
  "20261101": "Diwali",
};

// 🎨 Themes
const ASSETS: Record<number, { label: string; img: string }> = {
  0: { label: "JANUARY", img: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=1200" },
  1: { label: "FEBRUARY", img: "https://images.unsplash.com/photo-1518621736915-f3b1c41bfd00?w=1200" },
  2: { label: "MARCH", img: "https://images.unsplash.com/photo-1462275646964-a0e3386b89fa?w=1200" },
  3: { label: "APRIL", img: "https://picsum.photos/id/231/1200/800" },
  4: { label: "MAY", img: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=1200" },
  5: { label: "JUNE", img: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=1200" },
  6: { label: "JULY", img: "https://images.unsplash.com/photo-1505118380757-91f5f5632de0?w=1200" },
  7: { label: "AUGUST", img: "https://images.unsplash.com/photo-1473496169904-658ba7c44d8a?w=1200" },
  8: { label: "SEPTEMBER", img: "https://images.unsplash.com/photo-1508964942454-1a56651d54ac?w=1200" },
  9: { label: "OCTOBER", img: "https://images.unsplash.com/photo-1511497584788-876760111969?w=1200" },
  10: { label: "NOVEMBER", img: "https://images.unsplash.com/photo-1444492417251-9c84a5fa18e0?w=1200" },
  11: { label: "DECEMBER", img: "https://images.unsplash.com/photo-1512389142860-9c449e58a543?w=1200" },
};

export default function Calendar() {
  const [viewDate, setViewDate] = useState(new Date());
  const [range, setRange] = useState<{ start: Date | null; end: Date | null }>({
    start: null,
    end: null,
  });

  const [mNotes, setMNotes] = useState<Record<string, string>>({});
  const [dNotes, setDNotes] = useState<Record<string, string>>({});
  const [hoveredHoliday, setHoveredHoliday] = useState<string | null>(null);

  const today = new Date();
  const theme = ASSETS[viewDate.getMonth()];

  useEffect(() => {
    const m = localStorage.getItem("m_notes");
    const d = localStorage.getItem("d_notes");

    if (m) setMNotes(JSON.parse(m));
    if (d) setDNotes(JSON.parse(d));
  }, []);

  const days = useMemo(
    () =>
      eachDayOfInterval({
        start: startOfWeek(startOfMonth(viewDate), { weekStartsOn: 1 }),
        end: endOfWeek(endOfMonth(viewDate), { weekStartsOn: 1 }),
      }),
    [viewDate]
  );

  const handleClick = (date: Date) => {
    if (!range.start) setRange({ start: date, end: null });
    else if (!range.end)
      setRange(
        date < range.start
          ? { start: date, end: range.start }
          : { start: range.start, end: date }
      );
    else setRange({ start: date, end: null });
  };

  const clearRange = () => setRange({ start: null, end: null });

  const goToToday = () => {
    setViewDate(today);
    setRange({ start: today, end: null });
  };

  const monthKey = format(viewDate, "yyyyMM");

  const rangeKey =
    range.start && range.end
      ? `${format(range.start, "yyyyMMdd")}-${format(range.end, "yyyyMMdd")}`
      : range.start
      ? format(range.start, "yyyyMMdd")
      : "";

  return (
    <main className="min-h-screen bg-slate-100 flex items-center justify-center p-4">
      <div className="w-full max-w-5xl bg-white rounded-3xl shadow-xl overflow-hidden">

        {/* HERO */}
        <div className="relative h-64">
          <img src={theme.img} className="w-full h-full object-cover" />

          <div className="absolute top-4 left-4 flex gap-2 bg-white/20 backdrop-blur-md px-3 py-2 rounded-xl border border-white/30 shadow-md">
            <button onClick={() => setViewDate(subMonths(viewDate, 1))} className="p-1 text-white hover:bg-white/20 rounded-full">
              <ChevronLeft />
            </button>
            <button onClick={() => setViewDate(addMonths(viewDate, 1))} className="p-1 text-white hover:bg-white/20 rounded-full">
              <ChevronRight />
            </button>
          </div>

          <div className="absolute bottom-4 right-4 bg-white/20 backdrop-blur-md px-5 py-3 rounded-2xl text-white">
            <p className="text-sm opacity-80">{format(viewDate, "yyyy")}</p>
            <h1 className="text-3xl font-bold">{theme.label}</h1>
          </div>
        </div>

        {/* TOOLTIP */}
        {hoveredHoliday && (
          <div className="absolute top-4 left-1/2 -translate-x-1/2 bg-black text-white px-4 py-2 rounded-lg text-sm z-50">
            {HOLIDAYS[hoveredHoliday]}
          </div>
        )}

        <div className="flex flex-col md:flex-row p-6 gap-8">

          {/* NOTES */}
          <div className="flex flex-col gap-4 w-full md:w-72">

            <div className="flex gap-3">
              <button onClick={goToToday} className="flex items-center gap-2 text-sm">
                <CalendarDays size={16} /> Today
              </button>
              <button onClick={clearRange} className="flex items-center gap-2 text-sm text-red-500">
                <XCircle size={16} /> Clear
              </button>
            </div>

            {/* Monthly */}
            <div>
              <p className="text-[11px] font-bold text-slate-400 uppercase mb-1">
                Monthly
              </p>
              <textarea
                className="w-full h-20 border rounded-lg px-2 py-1 text-sm"
                value={mNotes[monthKey] || ""}
                onChange={(e) => {
                  const updated = { ...mNotes, [monthKey]: e.target.value };
                  setMNotes(updated);
                  localStorage.setItem("m_notes", JSON.stringify(updated));
                }}
              />
            </div>

            {/* Range */}
            <div>
              <p className="text-[11px] font-bold text-blue-500 uppercase mb-1">
                {range.start
                  ? range.end
                    ? "Range"
                    : "Date"
                  : "Select Date"}
              </p>

              {range.start && (
                <p className="text-[10px] text-slate-400 mb-1">
                  {format(range.start, "dd MMM")}
                  {range.end && ` → ${format(range.end, "dd MMM")}`}
                </p>
              )}

              <textarea
                disabled={!range.start}
                className="w-full h-24 border rounded-lg px-2 py-1 text-sm disabled:opacity-40"
                value={dNotes[rangeKey] || ""}
                onChange={(e) => {
                  const updated = { ...dNotes, [rangeKey]: e.target.value };
                  setDNotes(updated);
                  localStorage.setItem("d_notes", JSON.stringify(updated));
                }}
              />
            </div>
          </div>

          {/* CALENDAR */}
          <div className="flex-1">

            {/* DAY NAMES */}
            <div className="grid grid-cols-7 text-center text-xs font-bold text-slate-400 mb-2">
              {["MON","TUE","WED","THU","FRI","SAT","SUN"].map(d=>(
                <div key={d}>{d}</div>
              ))}
            </div>

            <div className="grid grid-cols-7 gap-2">
              {days.map((date) => {
                const key = format(date, "yyyyMMdd");
                const holiday = HOLIDAYS[key];
                const isMain = isSameMonth(date, viewDate);
                const isToday = isSameDay(date, today);
                const isStart = range.start && isSameDay(date, range.start);
                const isEnd = range.end && isSameDay(date, range.end);
                const inRange =
                  range.start &&
                  range.end &&
                  isWithinInterval(date, {
                    start: range.start,
                    end: range.end,
                  });

                const isWeekend = date.getDay() === 0 || date.getDay() === 6;

                return (
                  <div
                    key={date.toString()}
                    onClick={() => isMain && handleClick(date)}
                    onMouseEnter={() => holiday && setHoveredHoliday(key)}
                    onMouseLeave={() => setHoveredHoliday(null)}
                    className={`p-2 text-center rounded-lg cursor-pointer relative
                      ${isStart || isEnd ? "bg-blue-500 text-white" : ""}
                      ${inRange ? "bg-blue-100" : ""}
                      ${isWeekend ? "bg-red-50 text-red-500" : ""}
                      ${!isMain ? "opacity-30" : ""}
                    `}
                  >
                    {isToday && (
                      <div className="absolute inset-0 border-2 border-red-500 rounded-lg pointer-events-none"></div>
                    )}

                    {format(date, "d")}

                    {holiday && (
                      <div className="w-2 h-2 bg-red-500 rounded-full mx-auto mt-1"></div>
                    )}
                  </div>
                );
              })}
            </div>

          </div>
        </div>
      </div>
    </main>
  );
}