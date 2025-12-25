
import React from 'react';
import { TRIP_DAYS } from '../constants';

interface DayDetailProps {
  dayId: number;
  onBack: () => void;
  onOpenMap: () => void;
}

export const DayDetail: React.FC<DayDetailProps> = ({ dayId, onBack, onOpenMap }) => {
  const day = TRIP_DAYS.find(d => d.id === dayId);
  if (!day) return null;

  return (
    <div className="relative flex h-full min-h-screen w-full flex-col overflow-x-hidden bg-background-light dark:bg-background-dark">
      {/* Sticky Header */}
      <div className="sticky top-0 z-50 flex items-center bg-background-light/95 dark:bg-background-dark/95 backdrop-blur-md p-4 pb-2 justify-between border-b border-gray-200 dark:border-gray-800">
        <button 
          onClick={onBack}
          className="flex size-10 shrink-0 items-center justify-center rounded-full hover:bg-gray-200 dark:hover:bg-gray-800 transition-colors cursor-pointer"
        >
          <span className="material-symbols-outlined text-slate-900 dark:text-white">arrow_back</span>
        </button>
        <h2 className="text-slate-900 dark:text-white text-lg font-bold leading-tight tracking-[-0.015em] flex-1 text-center font-display">
          {dayId}일차: {day.title}
        </h2>
        <div className="flex items-center justify-end">
          <button 
            onClick={onOpenMap}
            className="flex items-center justify-center size-10 rounded-full hover:bg-gray-200 dark:hover:bg-gray-800 transition-colors text-primary"
          >
            <span className="material-symbols-outlined">map</span>
          </button>
        </div>
      </div>

      {/* Hero Section */}
      <div className="px-5 pt-6 pb-2">
        <span className="inline-block px-2.5 py-1 rounded-full bg-primary/10 text-primary text-xs font-bold tracking-wide mb-3 uppercase font-display">Day {dayId} Theme</span>
        <h1 className="text-slate-900 dark:text-white tracking-tight text-3xl font-bold leading-tight mb-3 font-display">
          {day.theme.split(':').length > 1 ? (
            <>
              {day.theme.split(':')[0]}<br />
              <span className="text-primary">{day.theme.split(':')[1]}</span>
            </>
          ) : day.theme}
        </h1>
        <p className="text-gray-600 dark:text-gray-400 text-sm leading-relaxed">
          {day.description}
        </p>
      </div>

      {/* Stats row if Day 3 (like in image) */}
      {day.stats && (
        <div className="px-5 py-4">
          <div className="flex items-center justify-between bg-white dark:bg-gray-800/50 rounded-xl p-4 border border-gray-100 dark:border-gray-800 shadow-sm">
            <div className="flex flex-col items-center">
              <span className="text-[10px] text-gray-500 font-medium mb-1">총 이동거리</span>
              <span className="text-xs font-bold flex items-center gap-1"><span className="material-symbols-outlined text-primary text-[16px]">directions_car</span>{day.stats.distance}</span>
            </div>
            <div className="w-px h-6 bg-gray-200 dark:bg-gray-700" />
            <div className="flex flex-col items-center">
              <span className="text-[10px] text-gray-500 font-medium mb-1">예상 걸음</span>
              <span className="text-xs font-bold flex items-center gap-1"><span className="material-symbols-outlined text-primary text-[16px]">directions_walk</span>{day.stats.steps}</span>
            </div>
            <div className="w-px h-6 bg-gray-200 dark:bg-gray-700" />
            <div className="flex flex-col items-center">
              <span className="text-[10px] text-gray-500 font-medium mb-1">경비 예산</span>
              <span className="text-xs font-bold flex items-center gap-1"><span className="material-symbols-outlined text-primary text-[16px]">payments</span>{day.stats.budget}</span>
            </div>
          </div>
        </div>
      )}

      {/* Timeline */}
      <div className="flex-1 flex flex-col pt-4 pb-24">
        <div className="relative px-5">
          {day.activities.map((act, idx) => (
            <div key={idx} className="grid grid-cols-[32px_1fr] gap-x-4 mb-8 relative group">
              {/* Line */}
              {idx < day.activities.length - 1 && (
                <div className="absolute left-[20px] top-8 bottom-[-40px] w-[2px] bg-gray-200 dark:bg-gray-800" />
              )}
              {/* Icon/Dot */}
              <div className="flex flex-col items-center pt-1">
                <div className={`size-3 rounded-full ring-4 ring-background-light dark:ring-background-dark z-10 relative ${act.highlight ? 'bg-primary' : 'bg-gray-300 dark:bg-gray-600'}`} />
              </div>
              {/* Content */}
              <div className="flex flex-col">
                <div className="flex items-baseline justify-between mb-1">
                  <p className={`${act.highlight ? 'text-primary' : 'text-slate-700 dark:text-slate-300'} font-bold font-display text-sm tracking-wide`}>{act.time}</p>
                  <span className="text-xs text-gray-500 font-medium">{act.duration}</span>
                </div>
                <div className={`p-4 rounded-xl shadow-sm border transition-colors ${act.highlight ? 'bg-gradient-to-br from-primary/90 to-blue-700 border-primary/20 text-white' : 'bg-white dark:bg-[#1a2230] border-gray-100 dark:border-gray-800'}`}>
                  <h4 className={`text-lg font-bold mb-2 ${act.highlight ? 'text-white' : 'text-slate-900 dark:text-white'}`}>{act.title}</h4>
                  
                  {act.imageUrl && (
                    <div className="w-full h-32 rounded-lg bg-gray-200 dark:bg-gray-700 mb-3 overflow-hidden relative">
                      <img src={act.imageUrl} alt={act.title} className="w-full h-full object-cover transform hover:scale-105 transition-transform duration-500" />
                      <div className="absolute top-2 right-2 bg-black/60 backdrop-blur-sm text-white text-[10px] px-2 py-0.5 rounded-full font-bold uppercase">
                        {act.category}
                      </div>
                    </div>
                  )}

                  {act.location && <p className={`text-xs mb-2 ${act.highlight ? 'text-blue-100' : 'text-gray-500'}`}>{act.location}</p>}
                  <p className={`text-xs mb-3 leading-relaxed ${act.highlight ? 'text-blue-50' : 'text-gray-600 dark:text-gray-400'}`}>
                    {act.description}
                  </p>
                  
                  <div className="flex gap-2">
                    <button className={`flex items-center gap-1.5 text-xs font-semibold transition-colors ${act.highlight ? 'bg-white/20 hover:bg-white/30 px-3 py-1.5 rounded-lg' : 'text-primary'}`}>
                      <span className="material-symbols-outlined text-[16px]">location_on</span>
                      지도에서 보기
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="flex justify-center mt-8 mb-8">
          <div className="px-4 py-2 bg-gray-100 dark:bg-gray-800 rounded-full text-xs font-medium text-gray-500 dark:text-gray-400">
            {dayId}일차 일정 종료
          </div>
        </div>
      </div>

      {/* FAB */}
      <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-40">
        <button 
          onClick={onOpenMap}
          className="flex items-center gap-2 bg-primary hover:bg-primary/90 text-white px-6 py-3 rounded-full shadow-xl shadow-primary/30 transition-transform active:scale-95"
        >
          <span className="material-symbols-outlined" style={{fontSize: '20px'}}>map</span>
          <span className="font-bold text-sm">전체 경로 지도 보기</span>
        </button>
      </div>
    </div>
  );
};
