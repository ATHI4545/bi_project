import { useState } from 'react';
import { Calendar } from 'lucide-react';

const DateRangeFilter = ({ onDateChange, historicalData }) => {
  const today = new Date().toISOString().split('T')[0];
  const ninetyDaysAgo = new Date(Date.now() - 90 * 24 * 60 * 60 * 1000).toISOString().split('T')[0];
  
  const [startDate, setStartDate] = useState(ninetyDaysAgo);
  const [endDate, setEndDate] = useState(today);

  const handleStartDateChange = (e) => {
    const newStartDate = e.target.value;
    setStartDate(newStartDate);
    onDateChange({ startDate: newStartDate, endDate });
  };

  const handleEndDateChange = (e) => {
    const newEndDate = e.target.value;
    setEndDate(newEndDate);
    onDateChange({ startDate, endDate: newEndDate });
  };

  const handlePresetRange = (days) => {
    const end = new Date().toISOString().split('T')[0];
    const start = new Date(Date.now() - days * 24 * 60 * 60 * 1000).toISOString().split('T')[0];
    setStartDate(start);
    setEndDate(end);
    onDateChange({ startDate: start, endDate: end });
  };

  // Calculate stats for selected date range
  const filteredData = historicalData.filter(day => {
    const dayDate = new Date(day.date);
    const start = new Date(startDate);
    const end = new Date(endDate);
    return dayDate >= start && dayDate <= end;
  });

  const totalSales = filteredData.reduce((sum, day) => sum + day.sales, 0);
  const avgDailySales = filteredData.length > 0 ? totalSales / filteredData.length : 0;

  return (
    <div className="date-range-filter">
      <div className="date-filter-header">
        <Calendar size={20} />
        <h3>Date Range Filter</h3>
      </div>

      <div className="date-filter-content">
        <div className="date-inputs">
          <div className="date-input-group">
            <label>Start Date</label>
            <input
              type="date"
              value={startDate}
              onChange={handleStartDateChange}
              max={endDate}
              min={ninetyDaysAgo}
              className="date-input"
            />
          </div>

          <div className="date-input-group">
            <label>End Date</label>
            <input
              type="date"
              value={endDate}
              onChange={handleEndDateChange}
              min={startDate}
              max={today}
              className="date-input"
            />
          </div>
        </div>

        <div className="date-presets">
          <button onClick={() => handlePresetRange(7)} className="preset-btn">
            Last 7 Days
          </button>
          <button onClick={() => handlePresetRange(30)} className="preset-btn">
            Last 30 Days
          </button>
          <button onClick={() => handlePresetRange(60)} className="preset-btn">
            Last 60 Days
          </button>
          <button onClick={() => handlePresetRange(90)} className="preset-btn">
            Last 90 Days
          </button>
        </div>

        <div className="date-range-stats">
          <div className="stat-item">
            <span className="stat-label">Selected Days:</span>
            <span className="stat-value">{filteredData.length}</span>
          </div>
          <div className="stat-item">
            <span className="stat-label">Total Sales:</span>
            <span className="stat-value">
              ₹{totalSales >= 10000000 
                ? (totalSales / 10000000).toFixed(2) + ' Cr'
                : (totalSales / 100000).toFixed(2) + ' L'}
            </span>
          </div>
          <div className="stat-item">
            <span className="stat-label">Avg Daily Sales:</span>
            <span className="stat-value">
              ₹{avgDailySales >= 100000 
                ? (avgDailySales / 100000).toFixed(2) + ' L'
                : (avgDailySales / 1000).toFixed(2) + ' K'}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DateRangeFilter;
