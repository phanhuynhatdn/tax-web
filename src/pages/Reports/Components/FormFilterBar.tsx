import React, { useEffect } from 'react';
import {
  Select,
  // DatePicker
} from 'antd';
import dayjs from 'dayjs';
import type { PeriodFilterValue } from 'src/types/tax.type';
import utc from 'dayjs/plugin/utc';
import { usePeriodStore } from 'src/store/usePeriodStore';
dayjs.extend(utc);

const { Option } = Select;

type FormFilterBarProps = {
  valueSelected?: (value: PeriodFilterValue, periodType?: string) => void;
  initData: PeriodFilterValue;
  editMode: boolean;
};

const FormFilterBar: React.FC<FormFilterBarProps> = ({
  valueSelected,
  initData,
  editMode,
}) => {
  const now = dayjs();
  const currentMonth = now.month() + 1;
  const currentYear = now.year();
  const {
    periodType,
    selectedMonth,
    selectedQuarter,
    year,
    fromMonth,
    toMonth,
    occurrenceDate,
    setPeriodType,
    setSelectedMonth,
    setSelectedQuarter,
    setYear,
    setFromMonth,
    setToMonth,
    // setOccurrenceDate,
    initFromData,
  } = usePeriodStore();

  useEffect(() => {
    if (!editMode && initData) {
      initFromData(initData);
    }
  }, [initData, editMode]);

  useEffect(() => {
    let result = {
      text: '',
      fromDate: '',
      toDate: '',
    };

    switch (periodType) {
      case 'MONTH': {
        const start = dayjs(`${year}-${selectedMonth}-01`).startOf('month');
        const isCurrentMonth =
          selectedMonth === currentMonth && year === currentYear;
        const end = isCurrentMonth
          ? dayjs().endOf('day')
          : dayjs(`${year}-${selectedMonth}-01`).endOf('month');
        result.text = `Tháng ${selectedMonth}/${year}`;
        result.fromDate = start.utc().toISOString();
        result.toDate = end.utc().toISOString();
        break;
      }

      case 'QUARTERLY': {
        const quarterStart = dayjs(`${year}-${fromMonth}-01`).startOf('month');
        const quarterEnd = dayjs(`${year}-${toMonth}-01`).endOf('month');

        const isCurrentQuarter =
          year === currentYear &&
          selectedQuarter === Math.ceil(currentMonth / 3);

        const end =
          isCurrentQuarter && toMonth === Math.ceil(currentMonth / 3) * 3
            ? dayjs().endOf('day')
            : quarterEnd;

        result.text = `Quý ${selectedQuarter} năm ${year} (Từ tháng ${fromMonth}/${year} Đến tháng ${toMonth}/${year})`;
        result.fromDate = quarterStart.utc().toISOString();
        result.toDate = end.utc().toISOString();
        break;
      }

      // case 'YEAR': {
      //   const start = dayjs(`${year}-${fromMonth}-01`).startOf('month');
      //   const end = dayjs(`${year}-${toMonth}-01`).endOf('month');
      //   result.text = `Năm ${year} (Từ tháng ${fromMonth}/${year} đến tháng ${toMonth}/${year})`;
      //   result.fromDate = start.utc().toISOString();
      //   result.toDate = end.utc().toISOString();
      //   break;
      // }

      // case 'OCCURRENCE': {
      //   const date = dayjs(occurrenceDate);
      //   result.text = `Lần phát sinh Ngày ${date.format('DD')} tháng ${date.format('MM')} năm ${date.format('YYYY')}`;
      //   result.fromDate = date.utc().toISOString();
      //   result.toDate = date.utc().toISOString();
      //   break;
      // }

      default:
        break;
    }

    valueSelected?.(result, periodType);
  }, [
    periodType,
    selectedMonth,
    selectedQuarter,
    fromMonth,
    toMonth,
    year,
    occurrenceDate,
  ]);

  useEffect(() => {
    if (periodType === 'QUARTERLY') {
      const quarter = Math.ceil(currentMonth / 3);
      setSelectedQuarter(quarter);
      setFromMonth((quarter - 1) * 3 + 1);
      setToMonth(quarter * 3);
    } else {
      setSelectedMonth(currentMonth);
    }
    // else if (periodType === 'YEAR') {
    //   setFromMonth(1);
    //   setToMonth(currentMonth);
    // } else if (periodType === 'OCCURRENCE') {
    //   setOccurrenceDate(dayjs().format('YYYY-MM-DD'));
    // }
  }, [periodType]);

  const getMonthsInQuarter = (quarter: number) => {
    const start = (quarter - 1) * 3 + 1;
    return [start, start + 1, start + 2];
  };

  const getAvailableQuarters = (selectedYear: number) => {
    if (selectedYear > currentYear) return [];
    if (selectedYear === currentYear) {
      const currentQuarter = Math.ceil(currentMonth / 3);
      return Array.from({ length: currentQuarter }, (_, i) => i + 1);
    }
    return [1, 2, 3, 4];
  };

  const getAvailableMonths = (selectedYear: number) => {
    return selectedYear === currentYear
      ? Array.from({ length: currentMonth }, (_, i) => i + 1)
      : Array.from({ length: 12 }, (_, i) => i + 1);
  };

  return (
    <div className="bg-white p-4 rounded-md shadow-sm flex flex-wrap gap-4">
      {/* Kỳ kê khai */}
      <div className="flex items-center gap-2">
        <label className="text-sm font-medium whitespace-nowrap">
          Kỳ kê khai:
        </label>
        <Select
          value={periodType}
          placeholder="Chọn kỳ kê khai"
          onChange={(value) => setPeriodType(value)}
          className="w-[180px]"
          disabled={!editMode}
        >
          <Option value="MONTH">Tháng</Option>
          <Option value="QUARTERLY">Quý</Option>
          {/* <Option value="YEAR">Năm</Option>
          <Option value="OCCURRENCE">Lần phát sinh</Option> */}
        </Select>
      </div>

      {
        // && periodType !== 'OCCURRENCE'
        periodType && (
          <div className="flex items-center gap-2">
            <label className="text-sm font-medium whitespace-nowrap">
              Năm:
            </label>
            <Select
              value={year.toString()}
              className="w-[100px]"
              disabled={!editMode}
              onChange={(value) => {
                const newYear = parseInt(value);
                setYear(newYear);
                if (periodType === 'MONTH') {
                  const months = getAvailableMonths(newYear);
                  setSelectedMonth(months[months.length - 1]);
                } else if (periodType === 'QUARTERLY') {
                  const quarters = getAvailableQuarters(newYear);
                  const lastQ = quarters[quarters.length - 1];
                  setSelectedQuarter(lastQ);
                  setFromMonth((lastQ - 1) * 3 + 1);
                  setToMonth(lastQ * 3);
                }
                // else if (periodType === 'YEAR') {
                //   const months = getAvailableMonths(newYear);
                //   setFromMonth(1);
                //   setToMonth(months[months.length - 1]);
                // }
              }}
            >
              {Array.from({ length: 100 }, (_, i) => {
                const y = currentYear - 99 + i;
                return (
                  <Option key={y} value={y.toString()}>
                    {y}
                  </Option>
                );
              })}
            </Select>
          </div>
        )
      }

      {periodType === 'MONTH' && (
        <div className="flex items-center gap-2">
          <label className="text-sm font-medium whitespace-nowrap">
            Tháng:
          </label>
          <Select
            value={`Tháng ${selectedMonth}`}
            className="w-[120px]"
            onChange={(value) => {
              const month = parseInt(value.split(' ')[1]);
              setSelectedMonth(month);
            }}
            disabled={!editMode}
          >
            {getAvailableMonths(year).map((m) => (
              <Option key={m} value={`Tháng ${m}`}>
                Tháng {m}
              </Option>
            ))}
          </Select>
        </div>
      )}

      {periodType === 'QUARTERLY' && (
        <>
          <div className="flex items-center gap-2">
            <label className="text-sm font-medium whitespace-nowrap">
              Quý:
            </label>
            <Select
              value={`Quý ${selectedQuarter}`}
              className="w-[120px]"
              onChange={(value) => {
                const q = parseInt(value.split(' ')[1]);
                setSelectedQuarter(q);
                setFromMonth((q - 1) * 3 + 1);
                setToMonth(q * 3);
              }}
              disabled={!editMode}
            >
              {getAvailableQuarters(year).map((q) => (
                <Option key={q} value={`Quý ${q}`}>
                  Quý {q}
                </Option>
              ))}
            </Select>
          </div>

          <div className="flex items-center gap-2">
            <label className="text-sm font-medium whitespace-nowrap">
              Từ tháng:
            </label>
            <Select
              value={`Tháng ${fromMonth}/${year}`}
              className="w-[150px]"
              onChange={(value) => {
                const month = parseInt(value.split(' ')[1]);
                setFromMonth(month);
              }}
              disabled={!editMode}
            >
              {getMonthsInQuarter(selectedQuarter).map((m) => (
                <Option key={m} value={`Tháng ${m}`}>
                  Tháng {m}
                </Option>
              ))}
            </Select>
          </div>

          <div className="flex items-center gap-2">
            <label className="text-sm font-medium whitespace-nowrap">
              Đến tháng:
            </label>
            <Select
              value={`Tháng ${toMonth}/${year}`}
              className="w-[150px]"
              onChange={(value) => {
                const month = parseInt(value.split(' ')[1]);
                setToMonth(month);
              }}
              disabled={!editMode}
            >
              {getMonthsInQuarter(selectedQuarter).map((m) => (
                <Option key={m} value={`Tháng ${m}`}>
                  Tháng {m}
                </Option>
              ))}
            </Select>
          </div>
        </>
      )}

      {/* {periodType === 'YEAR' && (
        <>
          <div className="flex items-center gap-2">
            <label className="text-sm font-medium whitespace-nowrap">
              Từ tháng:
            </label>
            <Select
              value={fromMonth}
              className="w-[120px]"
              onChange={(val) => setFromMonth(val)}
              disabled={!editMode}
            >
              {getAvailableMonths(year).map((m) => (
                <Option key={m} value={m}>
                  Tháng {m}
                </Option>
              ))}
            </Select>
          </div>
          <div className="flex items-center gap-2">
            <label className="text-sm font-medium whitespace-nowrap">
              Đến tháng:
            </label>
            <Select
              value={toMonth}
              className="w-[120px]"
              onChange={(val) => setToMonth(val)}
              disabled={!editMode}
            >
              {getAvailableMonths(year).map((m) => (
                <Option key={m} value={m}>
                  Tháng {m}
                </Option>
              ))}
            </Select>
          </div>
        </>
      )}

      {periodType === 'OCCURRENCE' && (
        <div className="flex items-center gap-2">
          <label className="text-sm font-medium whitespace-nowrap">
            Ngày phát sinh:
          </label>
          <DatePicker
            value={occurrenceDate ? dayjs(occurrenceDate) : null}
            className="w-[180px]"
            onChange={(date) =>
              setOccurrenceDate(date ? date.format('YYYY-MM-DD') : '')
            }
            disabledDate={(current) =>
              current && current > dayjs().endOf('day')
            }
            disabled={!editMode}
          />
        </div>
      )} */}
    </div>
  );
};

export default FormFilterBar;
