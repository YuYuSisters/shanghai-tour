
import React from 'react';
import { TRIP_DAYS } from '../constants';

interface TripOverviewProps {
  onStartTrip: () => void;
  onDaySelect: (id: number) => void;
}

export const TripOverview: React.FC<TripOverviewProps> = ({ onStartTrip, onDaySelect }) => {
  return (
    <div className="relative flex h-auto min-h-screen w-full flex-col overflow-x-hidden">
      {/* Header Image & Hero */}
      <div className="relative w-full h-[360px] shrink-0">
        <div 
          className="absolute inset-0 bg-cover bg-center" 
          style={{ backgroundImage: `url(${TRIP_DAYS[0].imageUrl})` }}
        />
        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-transparent to-black/80" />
        <div className="absolute bottom-0 left-0 w-full p-6 pb-8">
          <div className="flex items-center gap-2 mb-2">
            <span className="px-2.5 py-1 rounded-md bg-primary text-white text-xs font-bold tracking-wider uppercase">4박 5일</span>
            <span className="px-2.5 py-1 rounded-md bg-white/20 backdrop-blur-sm text-white text-xs font-medium">도시 탐험</span>
          </div>
          <h1 className="text-white font-display text-3xl font-bold leading-tight mb-1 shadow-sm">상하이 4박 5일</h1>
          <p className="text-white/90 text-sm font-medium leading-normal flex items-center gap-1">
            <span className="material-symbols-outlined text-[18px]">calendar_month</span>
            2023.10.24 - 2023.10.28
          </p>
        </div>
      </div>

      {/* Content Body */}
      <div className="relative -mt-4 bg-white dark:bg-[#1A202C] rounded-t-3xl px-4 pt-8 pb-32 flex-1 z-10 shadow-inner">
        {/* Headline & Description */}
        <div className="mb-8 px-2">
          <h2 className="text-[#111318] dark:text-white font-display text-2xl font-bold leading-tight mb-3">
            과거와 미래가<br />공존하는 도시
          </h2>
          <p className="text-[#616f89] dark:text-gray-400 text-base font-normal leading-relaxed">
            상하이의 현대적인 스카이라인과 역사적인 거리, 그리고 디즈니랜드까지 포함된 완벽한 4박 5일 일정입니다. 동서양의 매력이 조화롭게 어우러진 곳에서 잊지 못할 추억을 만들어보세요.
          </p>
        </div>

        {/* Itinerary List */}
        <div className="space-y-4">
          <div className="flex items-center justify-between px-2 mb-2">
            <h3 className="text-lg font-bold text-[#111318] dark:text-white">상세 일정</h3>
          </div>

          {TRIP_DAYS.map((day) => (
            <div 
              key={day.id}
              onClick={() => onDaySelect(day.id)}
              className="group relative flex items-center gap-4 bg-slate-50 dark:bg-slate-800/50 p-3 rounded-xl border border-transparent hover:border-primary/20 transition-all cursor-pointer shadow-sm hover:shadow-md"
            >
              <div className="relative shrink-0">
                <div 
                  className="bg-center bg-no-repeat bg-cover rounded-lg size-16 shadow-sm"
                  style={{ backgroundImage: `url(${day.imageUrl})` }}
                />
                <div className={`absolute -top-2 -left-2 text-white text-[10px] font-bold px-2 py-0.5 rounded-full shadow-sm z-10 ${day.id === 1 ? 'bg-primary' : 'bg-slate-400'}`}>
                  DAY {day.id}
                </div>
              </div>
              <div className="flex flex-col justify-center flex-1 min-w-0">
                <p className="text-[#111318] dark:text-white text-base font-bold leading-tight line-clamp-1 mb-1">{day.title}</p>
                <p className="text-[#616f89] dark:text-gray-400 text-sm font-normal leading-snug line-clamp-2">{day.description}</p>
              </div>
              <div className="shrink-0 text-[#9ca3af]">
                <span className="material-symbols-outlined">chevron_right</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Floating Action Button */}
      <div className="fixed bottom-6 left-0 w-full px-6 z-30 flex justify-center pointer-events-none">
        <button 
          onClick={onStartTrip}
          className="pointer-events-auto bg-primary text-white shadow-xl shadow-blue-500/30 rounded-full px-8 py-3.5 flex items-center gap-2 hover:bg-blue-600 transition-colors transform active:scale-95"
        >
          <span className="material-symbols-outlined">flight_takeoff</span>
          <span className="font-bold text-base tracking-wide">여행 준비하기</span>
        </button>
      </div>
    </div>
  );
};
