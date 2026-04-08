import { ChevronLeft, ChevronRight } from 'lucide-react';
import type { MonthData } from '../types/calendar';

interface MonthHeaderProps {
  monthData: MonthData;
  onNavigate: (direction: 'prev' | 'next') => void;
  imageUrl: string;
}

export const MonthHeader = ({ monthData, onNavigate, imageUrl }: MonthHeaderProps) => {
  return (
    <div className="relative overflow-hidden bg-white rounded-t-lg shadow-sm">
      <div className="relative h-64 md:h-80">
        <img
          src={imageUrl}
          alt={`${monthData.displayName} ${monthData.year}`}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/20 to-transparent"></div>

        <div className="absolute top-0 left-0 right-0 p-4 flex justify-between items-start">
          <button
            onClick={() => onNavigate('prev')}
            className="p-2 rounded-full bg-white/90 hover:bg-white shadow-md transition-all hover:scale-110"
            aria-label="Previous month"
          >
            <ChevronLeft className="w-5 h-5 text-gray-700" />
          </button>
          <button
            onClick={() => onNavigate('next')}
            className="p-2 rounded-full bg-white/90 hover:bg-white shadow-md transition-all hover:scale-110"
            aria-label="Next month"
          >
            <ChevronRight className="w-5 h-5 text-gray-700" />
          </button>
        </div>

        <div className="absolute bottom-0 right-0 bg-blue-500 text-white px-6 py-3 clip-diagonal">
          <div className="text-3xl font-bold">{monthData.year}</div>
          <div className="text-lg font-semibold tracking-wide">{monthData.displayName}</div>
        </div>
      </div>

      <style>{`
        .clip-diagonal {
          clip-path: polygon(15% 0%, 100% 0%, 100% 100%, 0% 100%);
        }
      `}</style>
    </div>
  );
};
