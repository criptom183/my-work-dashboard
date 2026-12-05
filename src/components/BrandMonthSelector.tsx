import React, { useState, useRef, useEffect } from 'react';
import { Calendar, ChevronLeft, ChevronRight, ChevronDown, Check } from 'lucide-react';
import { WorkItem } from '../types';
import {
  isSameMonth,
  getCurrentCalendarMonthLabel,
  formatYearMonthToLabel,
  parseMonthLabelToYearMonth,
  mergeAndSortMonths,
} from '../utils/monthHelper';

interface BrandMonthSelectorProps {
  availableMonths: string[];
  selectedMonth: string;
  onSelectMonth: (month: string) => void;
  allWorks: WorkItem[];
}

const MONTH_LABELS = [
  'Jan',
  'Feb',
  'Mar',
  'Apr',
  'May',
  'Jun',
  'Jul',
  'Aug',
  'Sep',
  'Oct',
  'Nov',
  'Dec',
];

export const BrandMonthSelector: React.FC<BrandMonthSelectorProps> = ({
  availableMonths,
  selectedMonth,
  onSelectMonth,
  allWorks,
}) => {
  const [isPickerOpen, setIsPickerOpen] = useState(false);
  const currentCalendarMonth = getCurrentCalendarMonthLabel();
  const parsedCurrent = parseMonthLabelToYearMonth(
    selectedMonth !== 'all' ? selectedMonth : currentCalendarMonth
  );
  const [pickerYear, setPickerYear] = useState<number>(
    parsedCurrent?.year ?? new Date().getFullYear()
  );
  const popoverRef = useRef<HTMLDivElement>(null);

  // Sync pickerYear when opening popover
  useEffect(() => {
    if (isPickerOpen) {
      const parsed = parseMonthLabelToYearMonth(
        selectedMonth !== 'all' ? selectedMonth : currentCalendarMonth
      );
      setPickerYear(parsed?.year ?? new Date().getFullYear());
    }
  }, [isPickerOpen, selectedMonth, currentCalendarMonth]);

  // Close popover on outside click or Escape key
  useEffect(() => {
    if (!isPickerOpen) return;
    const handleClickOutside = (e: MouseEvent) => {
      if (popoverRef.current && !popoverRef.current.contains(e.target as Node)) {
        setIsPickerOpen(false);
      }
    };
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setIsPickerOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [isPickerOpen]);

  // Compute monthly totals
  const getMonthTotal = (m: string) => {
    if (m === 'all') {
      return allWorks.reduce((acc, curr) => {
        if (curr.monthlyBreakdown && Object.keys(curr.monthlyBreakdown).length > 0) {
          return (
            acc +
            Object.values(curr.monthlyBreakdown).reduce(
              (a: number, b) => a + (Number(b) || 0),
              0
            )
          );
        }
        return acc + (curr.count || 0);
      }, 0);
    }
    return allWorks.reduce((acc, curr) => {
      if (curr.monthlyBreakdown) {
        for (const [key, count] of Object.entries(curr.monthlyBreakdown)) {
          if (isSameMonth(key, m)) {
            return acc + (Number(count) || 0);
          }
        }
      }
      if (isSameMonth(curr.month, m)) {
        return acc + (curr.count || 0);
      }
      return acc;
    }, 0);
  };

  const months = mergeAndSortMonths([availableMonths], true);
  const totalAll = getMonthTotal('all');

  const now = new Date();
  const nextMonthDate = new Date(now.getFullYear(), now.getMonth() + 1, 1);
  const nextCalendarMonth = formatYearMonthToLabel(
    nextMonthDate.getFullYear(),
    nextMonthDate.getMonth()
  );

  const handlePickMonth = (monthLabel: string) => {
    onSelectMonth(monthLabel);
    setIsPickerOpen(false);
  };

  return (
    <div className="relative flex flex-wrap items-center gap-2" ref={popoverRef}>
      <div className="inline-flex flex-wrap items-center gap-0.5 p-1 rounded-2xl sm:rounded-full bg-white border border-slate-200/90 shadow-2xs">
        {months.map((m) => {
          const isSelected = selectedMonth !== 'all' && isSameMonth(selectedMonth, m);
          const count = getMonthTotal(m);

          return (
            <button
              key={m}
              type="button"
              onClick={() => onSelectMonth(m)}
              className={`inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-bold transition-all cursor-pointer ${
                isSelected
                  ? 'bg-[#1D1B48] text-white shadow-xs'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
              }`}
            >
              <span>{m}</span>
              <span
                className={`px-1.5 py-0.5 rounded-full text-[10px] font-extrabold ${
                  isSelected
                    ? 'bg-[#FFC83B] text-[#1D1B48]'
                    : 'bg-slate-100 text-slate-500'
                }`}
              >
                {count}
              </span>
            </button>
          );
        })}

        {/* All Months Option */}
        <button
          type="button"
          onClick={() => onSelectMonth('all')}
          className={`inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-bold transition-all cursor-pointer ${
            selectedMonth === 'all'
              ? 'bg-[#1D1B48] text-white shadow-xs'
              : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
          }`}
        >
          <span>All months</span>
          <span
            className={`px-1.5 py-0.5 rounded-full text-[10px] font-extrabold ${
              selectedMonth === 'all'
                ? 'bg-[#FFC83B] text-[#1D1B48]'
                : 'bg-slate-100 text-slate-500'
            }`}
          >
            {totalAll}
          </span>
        </button>

        {/* Manual Month Picker Trigger */}
        <div className="h-4 w-px bg-slate-200 mx-1 hidden sm:block" />
        <button
          type="button"
          onClick={() => setIsPickerOpen((prev) => !prev)}
          aria-expanded={isPickerOpen}
          aria-haspopup="dialog"
          title="Manually choose or switch to any month"
          className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold transition-all cursor-pointer ${
            isPickerOpen
              ? 'bg-pink-50 text-[#E11D74] ring-1 ring-pink-200'
              : 'text-slate-600 hover:text-[#1D1B48] hover:bg-slate-100/80'
          }`}
        >
          <Calendar className="w-3.5 h-3.5" />
          <span>Change</span>
          <ChevronDown
            className={`w-3 h-3 transition-transform ${isPickerOpen ? 'rotate-180' : ''}`}
          />
        </button>
      </div>

      {/* Manual Month Picker Popover */}
      {isPickerOpen && (
        <div
          role="dialog"
          aria-label="Choose reporting month"
          className="absolute right-0 top-full mt-2 z-40 w-[296px] rounded-2xl bg-white border border-slate-200 shadow-xl p-3.5"
        >
          {/* Quick Actions */}
          <div className="flex items-center justify-between gap-1.5 mb-3 pb-2.5 border-b border-slate-100">
            <button
              type="button"
              onClick={() => handlePickMonth(currentCalendarMonth)}
              className={`flex-1 px-2.5 py-1.5 rounded-lg text-[11px] font-bold transition-colors cursor-pointer text-center ${
                selectedMonth !== 'all' && isSameMonth(selectedMonth, currentCalendarMonth)
                  ? 'bg-[#1D1B48] text-white'
                  : 'bg-emerald-50 text-emerald-700 hover:bg-emerald-100 border border-emerald-200/80'
              }`}
            >
              This month ({currentCalendarMonth})
            </button>
            <button
              type="button"
              onClick={() => handlePickMonth(nextCalendarMonth)}
              className="px-2.5 py-1.5 rounded-lg text-[11px] font-bold bg-slate-50 text-slate-700 hover:bg-slate-100 border border-slate-200/80 transition-colors cursor-pointer"
              title={`Switch to ${nextCalendarMonth}`}
            >
              Next →
            </button>
          </div>

          {/* Year Navigation */}
          <div className="flex items-center justify-between mb-2.5 px-1">
            <button
              type="button"
              onClick={() => setPickerYear((y) => y - 1)}
              className="p-1.5 rounded-lg text-slate-500 hover:text-slate-900 hover:bg-slate-100 transition-colors cursor-pointer"
              aria-label="Previous year"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <span className="text-sm font-extrabold text-[#1D1B48] tracking-tight">
              {pickerYear}
            </span>
            <button
              type="button"
              onClick={() => setPickerYear((y) => y + 1)}
              className="p-1.5 rounded-lg text-slate-500 hover:text-slate-900 hover:bg-slate-100 transition-colors cursor-pointer"
              aria-label="Next year"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>

          {/* 12-Month Grid */}
          <div className="grid grid-cols-3 gap-1.5">
            {MONTH_LABELS.map((shortLabel, idx) => {
              const label = formatYearMonthToLabel(pickerYear, idx);
              const isSelected = selectedMonth !== 'all' && isSameMonth(selectedMonth, label);
              const isCurrentCal = isSameMonth(label, currentCalendarMonth);
              const count = getMonthTotal(label);
              const hasData = count > 0;

              return (
                <button
                  key={label}
                  type="button"
                  onClick={() => handlePickMonth(label)}
                  className={`relative flex flex-col items-center justify-center py-2 px-2 rounded-xl text-xs font-bold transition-all cursor-pointer border ${
                    isSelected
                      ? 'bg-[#1D1B48] text-white border-[#1D1B48] shadow-xs'
                      : isCurrentCal
                      ? 'bg-pink-50/70 text-[#E11D74] border-pink-200 hover:bg-pink-100/70'
                      : hasData
                      ? 'bg-slate-50 text-slate-800 border-slate-200/80 hover:bg-slate-100'
                      : 'bg-white text-slate-600 border-slate-100 hover:bg-slate-50 hover:border-slate-200'
                  }`}
                >
                  <div className="flex items-center gap-1">
                    <span>{shortLabel}</span>
                    {isSelected && <Check className="w-3 h-3 text-[#FFC83B]" />}
                  </div>
                  <span
                    className={`text-[10px] font-semibold mt-0.5 ${
                      isSelected
                        ? 'text-indigo-200'
                        : hasData
                        ? 'text-slate-500'
                        : 'text-slate-400'
                    }`}
                  >
                    {hasData ? `${count} items` : isCurrentCal ? 'Current' : '0 items'}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
};
