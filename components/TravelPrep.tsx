
import React, { useState } from 'react';
import { CHECKLIST_DATA } from '../constants';
import { ChecklistItem } from '../types';

interface TravelPrepProps {
  onBack: () => void;
  onOpenPaymentGuide: () => void;
}

export const TravelPrep: React.FC<TravelPrepProps> = ({ onBack, onOpenPaymentGuide }) => {
  const [items, setItems] = useState<ChecklistItem[]>(CHECKLIST_DATA);

  const toggleItem = (id: string) => {
    setItems(prev => prev.map(it => it.id === id ? { ...it, completed: !it.completed } : it));
  };

  const completedCount = items.filter(it => it.completed).length;
  const progressPercent = Math.round((completedCount / items.length) * 100);

  const groupedItems = items.reduce((acc, it) => {
    if (!acc[it.category]) acc[it.category] = [];
    acc[it.category].push(it);
    return acc;
  }, {} as Record<string, ChecklistItem[]>);

  return (
    <div className="relative flex h-full min-h-screen w-full flex-col bg-white dark:bg-background-dark">
      {/* Header */}
      <div className="sticky top-0 z-20 flex items-center bg-white/90 dark:bg-background-dark/90 backdrop-blur-md p-4 pb-2 justify-between border-b border-gray-100 dark:border-gray-800">
        <button onClick={onBack} className="flex size-10 shrink-0 items-center justify-center rounded-full hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors">
          <span className="material-symbols-outlined">arrow_back</span>
        </button>
        <h2 className="text-slate-900 dark:text-white text-lg font-bold flex-1 text-center">여행 준비</h2>
        <div className="w-10" />
      </div>

      {/* Headline */}
      <div className="px-6 pt-8 pb-4">
        <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-primary/10 border border-primary/20 mb-4">
          <span className="material-symbols-outlined text-primary text-[16px]">flight_takeoff</span>
          <span className="text-xs font-bold text-primary uppercase tracking-wide">D-Day 14</span>
        </div>
        <h1 className="text-slate-900 dark:text-white tracking-tight text-[28px] font-bold leading-[1.2] mb-2">스마트한 상하이 여행을<br />위한 필수 가이드</h1>
        <p className="text-[#616f89] dark:text-gray-400 text-sm font-normal leading-relaxed">비자부터 알리페이까지, 출국 전 완벽하게 준비하세요.</p>
      </div>

      {/* Progress Bar */}
      <div className="px-6 py-2 mb-4">
        <div className="flex flex-col gap-2 rounded-xl bg-gray-50 dark:bg-gray-800/50 p-4 border border-gray-100 dark:border-gray-800">
          <div className="flex justify-between items-center">
            <p className="text-slate-900 dark:text-white text-sm font-bold">준비 진행률</p>
            <span className="text-xs font-medium text-primary bg-primary/10 dark:bg-primary/20 px-2 py-0.5 rounded-full">{progressPercent}% 완료</span>
          </div>
          <div className="relative h-2.5 w-full rounded-full bg-gray-200 dark:bg-gray-700 overflow-hidden">
            <div className="absolute top-0 left-0 h-full rounded-full bg-gradient-to-r from-primary to-blue-400 transition-all duration-500" style={{ width: `${progressPercent}%` }} />
          </div>
          <p className="text-gray-500 text-xs text-right mt-1">총 {items.length}개 중 {completedCount}개 완료</p>
        </div>
      </div>

      {/* List */}
      <div className="flex-1 pb-24">
        {/* Explicitly cast Object.entries to avoid 'itms' being inferred as 'unknown' */}
        {(Object.entries(groupedItems) as [string, ChecklistItem[]][]).map(([cat, itms]) => (
          <div key={cat} className="mb-2">
            <div className="sticky top-[68px] z-10 bg-white dark:bg-background-dark px-6 py-3 border-b border-gray-50 dark:border-gray-800/50">
              <h3 className="text-gray-500 text-xs font-bold uppercase tracking-wider flex items-center gap-2">
                <span className="material-symbols-outlined text-[16px]">{cat === '필수 서류' ? 'description' : cat === '예약' ? 'book_online' : 'smartphone'}</span>
                {cat}
              </h3>
            </div>
            <div className="px-6">
              {itms.map(item => (
                <label key={item.id} className="relative flex gap-x-4 py-4 group cursor-pointer border-b border-gray-100 dark:border-gray-800 last:border-0">
                  <input 
                    type="checkbox" 
                    checked={item.completed} 
                    onChange={() => toggleItem(item.id)}
                    className="peer sr-only" 
                  />
                  <div className="mt-0.5 h-6 w-6 shrink-0 rounded-lg border-2 border-gray-300 dark:border-gray-600 bg-transparent text-primary peer-checked:bg-primary peer-checked:border-primary transition-all flex items-center justify-center group-hover:border-primary/50">
                    <span className="material-symbols-outlined text-white text-[18px] scale-0 peer-checked:scale-100 transition-transform duration-200">check</span>
                  </div>
                  <div className="flex-1 transition-opacity duration-200 peer-checked:opacity-40">
                    <div className="flex justify-between items-start">
                      <p className={`text-slate-900 dark:text-white text-base font-medium leading-normal ${item.completed ? 'line-through' : ''}`}>{item.title}</p>
                      {item.isEssential && <span className="ml-2 inline-flex items-center rounded-md bg-gray-100 dark:bg-gray-800 px-2 py-1 text-xs font-medium text-gray-600 dark:text-gray-400">필수</span>}
                      {item.title.includes('알리페이') && (
                        <button onClick={(e) => { e.preventDefault(); onOpenPaymentGuide(); }} className="ml-2 p-1.5 rounded-md bg-primary/5 hover:bg-primary/10 text-primary transition-colors shrink-0">
                          <span className="material-symbols-outlined text-[18px]">info</span>
                        </button>
                      )}
                    </div>
                    <p className="text-gray-500 text-sm font-normal mt-0.5">{item.description}</p>
                  </div>
                </label>
              ))}
            </div>
          </div>
        ))}
      </div>

      <div className="fixed bottom-8 right-6 z-30">
        <button className="group flex items-center gap-2 bg-[#111318] dark:bg-primary text-white pl-4 pr-5 py-3.5 rounded-full shadow-xl hover:scale-[1.02] active:scale-95 transition-all">
          <span className="material-symbols-outlined text-[24px]">add</span>
          <span className="text-sm font-bold tracking-wide">할 일 추가</span>
        </button>
      </div>
    </div>
  );
};
