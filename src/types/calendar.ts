export interface DateSelection {
  startDate: Date | null;
  endDate: Date | null;
}

export interface NoteEntry {
  id: string;
  content: string;
  dateRange: {
    start: string;
    end: string;
  };
  timestamp: number;
}

export interface CalendarDay {
  date: Date;
  isCurrentMonth: boolean;
  isToday: boolean;
  isWeekend: boolean;
}

export interface MonthData {
  year: number;
  month: number;
  displayName: string;
}
