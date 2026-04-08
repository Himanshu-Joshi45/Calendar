import { useState, useCallback } from 'react';
import type { DateSelection, MonthData } from '../types/calendar';
import { MONTH_NAMES, generateCalendarDays } from '../utils/dateUtils';

export const useCalendar = () => {
  const currentDate = new Date();
  const [activeMonth, setActiveMonth] = useState<MonthData>({
    year: currentDate.getFullYear(),
    month: currentDate.getMonth(),
    displayName: MONTH_NAMES[currentDate.getMonth()]
  });

  const [selection, setSelection] = useState<DateSelection>({
    startDate: null,
    endDate: null
  });

  const calendarDays = generateCalendarDays(activeMonth.year, activeMonth.month);

  const navigateMonth = useCallback((direction: 'prev' | 'next') => {
    setActiveMonth(current => {
      let newMonth = current.month + (direction === 'next' ? 1 : -1);
      let newYear = current.year;

      if (newMonth > 11) {
        newMonth = 0;
        newYear += 1;
      } else if (newMonth < 0) {
        newMonth = 11;
        newYear -= 1;
      }

      return {
        year: newYear,
        month: newMonth,
        displayName: MONTH_NAMES[newMonth]
      };
    });
  }, []);

  const handleDateClick = useCallback((date: Date) => {
    setSelection(current => {
      if (!current.startDate || (current.startDate && current.endDate)) {
        return { startDate: date, endDate: null };
      }

      if (date < current.startDate) {
        return { startDate: date, endDate: current.startDate };
      }

      return { startDate: current.startDate, endDate: date };
    });
  }, []);

  const clearSelection = useCallback(() => {
    setSelection({ startDate: null, endDate: null });
  }, []);

  return {
    activeMonth,
    calendarDays,
    selection,
    navigateMonth,
    handleDateClick,
    clearSelection
  };
};
