import  type { CalendarDay, DateSelection } from '../types/calendar';
import { WEEKDAY_LABELS, isSameDay, isDateInRange } from '../utils/dateUtils';

interface CalendarGridProps {
  days: CalendarDay[];
  selection: DateSelection;
  onDateClick: (date: Date) => void;
}

export const CalendarGrid = ({ days, selection, onDateClick }: CalendarGridProps) => {
  const getDayClassNames = (day: CalendarDay): string => {
    const baseClasses = 'aspect-square flex items-center justify-center text-sm font-medium cursor-pointer transition-all duration-200';
    const classes: string[] = [baseClasses];

    if (!day.isCurrentMonth) {
      classes.push('text-gray-300 hover:text-gray-400');
    } else {
      classes.push('text-gray-700 hover:bg-blue-50');
    }

    if (day.isToday) {
      classes.push('ring-2 ring-blue-400 ring-inset');
    }

    const isStart = selection.startDate && isSameDay(day.date, selection.startDate);
    const isEnd = selection.endDate && isSameDay(day.date, selection.endDate);
    const isInRange = isDateInRange(day.date, selection.startDate, selection.endDate);

    if (isStart || isEnd) {
      classes.push('bg-blue-500 text-white font-bold hover:bg-blue-600');
      if (isStart) classes.push('rounded-l-full');
      if (isEnd) classes.push('rounded-r-full');
      if (isStart && isEnd) classes.push('rounded-full');
    } else if (isInRange) {
      classes.push('bg-blue-100 text-blue-900');
    }

    if (day.isWeekend && day.isCurrentMonth) {
      classes.push('text-blue-600 font-semibold');
    }

    return classes.join(' ');
  };

  return (
    <div className="bg-white p-4 md:p-6">
      <div className="grid grid-cols-7 gap-1 mb-2">
        {WEEKDAY_LABELS.map(label => (
          <div key={label} className="text-center text-xs font-bold text-gray-500 py-2">
            {label}
          </div>
        ))}
      </div>

      <div className="grid grid-cols-7 gap-1">
        {days.map((day, index) => (
          <button
            key={index}
            onClick={() => onDateClick(day.date)}
            className={getDayClassNames(day)}
            type="button"
          >
            {day.date.getDate()}
          </button>
        ))}
      </div>
    </div>
  );
};
