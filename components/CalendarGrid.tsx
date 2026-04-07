import React from 'react';
import { format, startOfMonth, endOfMonth, startOfWeek, endOfWeek, isSameMonth, isSameDay, addDays, isWithinInterval } from 'date-fns';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs: ClassValue[]) { return twMerge(clsx(inputs)); }

interface GridProps {
  currentMonth: Date;
  setCurrentMonth: (d: Date) => void;
  startDate: Date | null;
  endDate: Date | null;
  onDateClick: (d: Date) => void;
}

export default function CalendarGrid({ currentMonth, setCurrentMonth, startDate, endDate, onDateClick }: GridProps) {
  const monthStart = startOfMonth(currentMonth);
  const monthEnd = endOfMonth(monthStart);
  const startDateView = startOfWeek(monthStart, { weekStartsOn: 1 });
  const endDateView = endOfWeek(monthEnd, { weekStartsOn: 1 });

  const rows = [];
  let days = [];
  let day = startDateView;

  while (day <= endDateView) {
    for (let i = 0; i < 7; i++) {
      const cloneDay = day;
      const isSelected = (startDate && isSameDay(day, startDate)) || (endDate && isSameDay(day, endDate));
      const isInRange = startDate && endDate && isWithinInterval(day, { start: startDate, end: endDate });
      
      days.push(
        <div
          key={day.toString()}
          className={cn(
            "relative h-14 sm:h-20 border-r border-b flex flex-col items-center justify-center cursor-pointer transition-all hover:bg-blue-50",
            !isSameMonth(day, monthStart) && "bg-gray-50 text-gray-300",
            isSelected && "bg-blue-600 text-white z-10 scale-105 shadow-lg rounded-sm",
            isInRange && !isSelected && "bg-blue-50 text-blue-700"
          )}
          onClick={() => onDateClick(cloneDay)}
        >
          <span className="text-sm font-bold">{format(day, 'd')}</span>
        </div>
      );
      day = addDays(day, 1);
    }
    rows.push(<div className="grid grid-cols-7 border-l border-t" key={day.toString()}>{days}</div>);
    days = [];
  }

  return (
    <div className="flex-grow flex flex-col bg-white">
      <div className="flex items-center justify-between px-8 py-6 border-b">
        <h2 className="text-3xl font-black text-gray-800 uppercase italic tracking-tighter">
          {format(currentMonth, 'MMMM')}
        </h2>
        <div className="flex gap-4">
          <button onClick={() => setCurrentMonth(addDays(currentMonth, -30))} className="hover:text-blue-600 transition-colors"><ChevronLeft /></button>
          <button onClick={() => setCurrentMonth(addDays(currentMonth, 30))} className="hover:text-blue-600 transition-colors"><ChevronRight /></button>
        </div>
      </div>
      <div className="p-4 sm:p-8">
        <div className="grid grid-cols-7 mb-2">
          {['MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT', 'SUN'].map(d => (
            <div key={d} className="text-center text-[10px] font-black text-gray-400 tracking-widest">{d}</div>
          ))}
        </div>
        {rows}
      </div>
    </div>
  );
}