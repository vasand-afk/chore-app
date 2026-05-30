'use client';

import { useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { ChoreWithMember } from '@/types';

interface CalendarProps {
  chores: ChoreWithMember[];
  onChoreClick: (chore: ChoreWithMember) => void;
}

export default function Calendar({ chores, onChoreClick }: CalendarProps) {
  const [currentDate, setCurrentDate] = useState(new Date(2026, 4, 1)); // May 2026

  const getDaysInMonth = (date: Date) => {
    return new Date(date.getFullYear(), date.getMonth() + 1, 0).getDate();
  };

  const getFirstDayOfMonth = (date: Date) => {
    return new Date(date.getFullYear(), date.getMonth(), 1).getDay();
  };

  const monthName = currentDate.toLocaleString('default', { month: 'long', year: 'numeric' });
  const daysInMonth = getDaysInMonth(currentDate);
  const firstDay = getFirstDayOfMonth(currentDate);
  const days = Array.from({ length: daysInMonth }, (_, i) => i + 1);
  const emptyDays = Array.from({ length: firstDay }, (_, i) => i);

  const getChoresForDay = (day: number) => {
    const date = new Date(currentDate.getFullYear(), currentDate.getMonth(), day);
    return chores.filter((chore) => {
      const choreDate = new Date(chore.dueDate);
      return (
        choreDate.getDate() === day &&
        choreDate.getMonth() === date.getMonth() &&
        choreDate.getFullYear() === date.getFullYear()
      );
    });
  };

  const goToPrevMonth = () => {
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() - 1));
  };

  const goToNextMonth = () => {
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() + 1));
  };

  return (
    <div className="bg-white rounded-lg border border-gray-200 p-6">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold text-gray-900">{monthName}</h2>
        <div className="flex gap-2">
          <button
            onClick={goToPrevMonth}
            className="p-2 hover:bg-gray-100 rounded-md transition-colors"
          >
            <ChevronLeft size={20} />
          </button>
          <button
            onClick={goToNextMonth}
            className="p-2 hover:bg-gray-100 rounded-md transition-colors"
          >
            <ChevronRight size={20} />
          </button>
        </div>
      </div>

      {/* Day headers */}
      <div className="grid grid-cols-7 gap-2 mb-2">
        {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map((day) => (
          <div key={day} className="text-center text-sm font-semibold text-gray-600 py-2">
            {day}
          </div>
        ))}
      </div>

      {/* Calendar grid */}
      <div className="grid grid-cols-7 gap-2">
        {emptyDays.map((_, i) => (
          <div key={`empty-${i}`} className="h-24 bg-gray-50 rounded-md" />
        ))}
        {days.map((day) => {
          const dayChores = getChoresForDay(day);
          return (
            <div
              key={day}
              className="h-24 bg-white border border-gray-200 rounded-md p-2 hover:border-blue-400 transition-colors cursor-pointer overflow-y-auto"
            >
              <div className="text-sm font-semibold text-gray-900 mb-1">{day}</div>
              <div className="space-y-1">
                {dayChores.slice(0, 2).map((chore) => (
                  <div
                    key={chore.id}
                    onClick={() => onChoreClick(chore)}
                    className="text-xs text-white px-2 py-1 rounded truncate hover:opacity-80 transition-opacity"
                    style={{ backgroundColor: chore.assignedMember.color }}
                  >
                    {chore.title}
                  </div>
                ))}
                {dayChores.length > 2 && (
                  <div className="text-xs text-gray-500 px-2">+{dayChores.length - 2} more</div>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
