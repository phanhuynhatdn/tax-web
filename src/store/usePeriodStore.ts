import { create } from 'zustand';
import dayjs from 'dayjs';

export type PeriodType = 'MONTH' | 'QUARTERLY';
// | 'YEAR' | 'OCCURRENCE';

interface PeriodStore {
  periodType?: PeriodType;
  selectedMonth: number;
  selectedQuarter: number;
  year: number;
  fromMonth: number;
  toMonth: number;
  occurrenceDate: string;

  // Actions
  setPeriodType: (type: PeriodType) => void;
  setSelectedMonth: (month: number) => void;
  setSelectedQuarter: (quarter: number) => void;
  setYear: (year: number) => void;
  setFromMonth: (month: number) => void;
  setToMonth: (month: number) => void;
  setOccurrenceDate: (date: string) => void;
  resetFilterBar: () => void;
  initFromData: (initData: {
    text?: string;
    fromDate: string;
    toDate: string;
  }) => void;
}

export const usePeriodStore = create<PeriodStore>((set) => {
  const now = dayjs();
  const currentMonth = now.month() + 1;
  const currentYear = now.year();

  return {
    periodType: undefined,
    selectedMonth: currentMonth,
    selectedQuarter: Math.ceil(currentMonth / 3),
    year: currentYear,
    fromMonth: (Math.ceil(currentMonth / 3) - 1) * 3 + 1,
    toMonth: Math.ceil(currentMonth / 3) * 3,
    occurrenceDate: now.format('YYYY-MM-DD'),

    setPeriodType: (type) => set({ periodType: type }),
    setSelectedMonth: (month) => set({ selectedMonth: month }),
    setSelectedQuarter: (quarter) => set({ selectedQuarter: quarter }),
    setYear: (year) => set({ year }),
    setFromMonth: (month) => set({ fromMonth: month }),
    setToMonth: (month) => set({ toMonth: month }),
    setOccurrenceDate: (date) => set({ occurrenceDate: date }),
    resetFilterBar: () => {
      const now = dayjs();
      const currentMonth = now.month() + 1;
      const currentYear = now.year();
      const currentQuarter = Math.ceil(currentMonth / 3);

      set({
        periodType: undefined,
        selectedMonth: currentMonth,
        selectedQuarter: currentQuarter,
        year: currentYear,
        fromMonth: (currentQuarter - 1) * 3 + 1,
        toMonth: currentQuarter * 3,
        occurrenceDate: now.format('YYYY-MM-DD'),
      });
    },
    initFromData: (initData) => {
      if (!initData?.fromDate || !initData?.toDate) {
        return;
      }
      const from = dayjs(initData.fromDate);
      const to = dayjs(initData.toDate);
      // const isSameDay = from.isSame(to, 'day');
      const isSameMonth =
        from.month() === to.month() && from.year() === to.year();
      const y = from.year();

      // if (isSameDay) {
      //   set({
      //     periodType: 'OCCURRENCE',
      //     occurrenceDate: from.format('YYYY-MM-DD'),
      //   });
      // } else
      if (isSameMonth) {
        set({
          periodType: 'MONTH',
          year: y,
          selectedMonth: from.month() + 1,
        });
      } else {
        const q = Math.floor(from.month() / 3) + 1;

        set({
          periodType: 'QUARTERLY',
          year: y,
          selectedQuarter: q,
          fromMonth: from.month() + 1,
          toMonth: to.month() + 1,
        });
      }
    },
  };
});
