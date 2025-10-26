import { useState } from 'react';
import { BarChart3, Calendar, MapPin } from 'lucide-react';
import './App.css';
import KPIDashboard from './components/KPIDashboard';
import KPICards from './components/KPICards';
import SalesPredictionChart from './components/SalesPredictionChart';
import CategoryChart from './components/CategoryChart';
import BranchComparisonChart from './components/BranchComparisonChart';
import HourlyTrendsChart from './components/HourlyTrendsChart';
import ProductAnalysisChart from './components/ProductAnalysisChart';
import ProductTable from './components/ProductTable';
import DistrictTalukFilter from './components/DistrictTalukFilter';
import DateRangeFilter from './components/DateRangeFilter';
import {
  kpiData,
  historicalData,
  predictedData,
  categoryData,
  branchData,
  hourlyData,
  productData,
} from './data/salesData';

function App() {
  const [selectedLocation, setSelectedLocation] = useState({ district: 'All', taluk: 'All' });
  
  const today = new Date().toISOString().split('T')[0];
  const ninetyDaysAgo = new Date(Date.now() - 90 * 24 * 60 * 60 * 1000).toISOString().split('T')[0];
  const [dateRange, setDateRange] = useState({
    startDate: ninetyDaysAgo,
    endDate: today
  });

  const currentDate = new Date().toLocaleDateString('en-US', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });

  // Filter data by date range
  const dateFilteredHistoricalData = historicalData.filter(day => {
    const dayDate = new Date(day.date);
    const start = new Date(dateRange.startDate);
    const end = new Date(dateRange.endDate);
    return dayDate >= start && dayDate <= end;
  });

  // Filter branch data based on selected district and taluk
  const filteredBranchData = branchData.filter(branch => {
    if (selectedLocation.district === 'All') return true;
    if (selectedLocation.taluk === 'All') return branch.district === selectedLocation.district;
    return branch.district === selectedLocation.district && branch.taluk === selectedLocation.taluk;
  });

  // Calculate filtered KPIs based on selected location
  const filteredKpiData = {
    ...kpiData,
    totalSales: filteredBranchData.reduce((sum, branch) => sum + branch.sales, 0) || kpiData.totalSales,
    totalTransactions: filteredBranchData.reduce((sum, branch) => sum + branch.transactions, 0) || kpiData.totalTransactions,
    averageTicket: filteredBranchData.length > 0 
      ? Math.round(filteredBranchData.reduce((sum, branch) => sum + branch.avgTicket, 0) / filteredBranchData.length)
      : kpiData.averageTicket,
    topBranch: filteredBranchData.length > 0
      ? filteredBranchData.sort((a, b) => b.sales - a.sales)[0].branch
      : kpiData.topBranch,
    topDistrict: selectedLocation.district !== 'All' ? selectedLocation.district : kpiData.topDistrict,
  };

  // Calculate KPIs from date-filtered data
  const dateRangeSales = dateFilteredHistoricalData.reduce((sum, day) => sum + day.sales, 0);
  const dateRangeTransactions = dateFilteredHistoricalData.reduce((sum, day) => sum + day.transactions, 0);
  
  // Update KPIs with date range data if significant
  const finalKpiData = {
    ...filteredKpiData,
    totalSales: dateRangeSales > 0 ? dateRangeSales : filteredKpiData.totalSales,
    totalTransactions: dateRangeTransactions > 0 ? dateRangeTransactions : filteredKpiData.totalTransactions,
    averageTicket: dateRangeTransactions > 0 ? Math.round(dateRangeSales / dateRangeTransactions) : filteredKpiData.averageTicket,
  };

  // Filter product data by district
  const filteredProductData = selectedLocation.district === 'All'
    ? productData
    : productData.filter(product => product.topDistrict === selectedLocation.district);

  // Filter category data based on location (adjust proportionally)
  const filteredCategoryData = selectedLocation.district === 'All'
    ? categoryData
    : categoryData.map(cat => {
        // Adjust sales proportionally based on filtered branches
        const proportion = filteredBranchData.length > 0 
          ? filteredBranchData.reduce((sum, b) => sum + b.sales, 0) / branchData.reduce((sum, b) => sum + b.sales, 0)
          : 1;
        return {
          ...cat,
          sales: Math.round(cat.sales * proportion)
        };
      });

  // Adjust historical data based on location
  const adjustedHistoricalData = selectedLocation.district === 'All'
    ? dateFilteredHistoricalData
    : dateFilteredHistoricalData.map(day => {
        const proportion = filteredBranchData.length > 0
          ? filteredBranchData.reduce((sum, b) => sum + b.sales, 0) / branchData.reduce((sum, b) => sum + b.sales, 0)
          : 0.3;
        return {
          ...day,
          sales: Math.round(day.sales * proportion),
          transactions: Math.round(day.transactions * proportion)
        };
      });

  const adjustedPredictedData = selectedLocation.district === 'All'
    ? predictedData
    : predictedData.map(day => {
        const proportion = filteredBranchData.length > 0
          ? filteredBranchData.reduce((sum, b) => sum + b.sales, 0) / branchData.reduce((sum, b) => sum + b.sales, 0)
          : 0.3;
        return {
          ...day,
          predictedSales: Math.round(day.predictedSales * proportion)
        };
      });

  return (
    <div className="dashboard">
      {/* Header */}
      <header className="dashboard-header">
        <div className="header-content">
          <div className="header-left">
            <BarChart3 size={32} className="header-icon" />
            <div>
              <h1>🛒 Tamil Nadu Supermarket Sales Analytics</h1>
              <p className="header-subtitle">
                <MapPin size={16} style={{ display: 'inline', marginRight: '5px' }} />
                District & Taluk-wise Business Intelligence Dashboard
              </p>
            </div>
          </div>
          <div className="header-right">
            <Calendar size={20} />
            <span>{currentDate}</span>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="dashboard-main">
        {/* Filters Row */}
        <section className="dashboard-section">
          <div className="filters-grid">
            <DistrictTalukFilter onFilterChange={setSelectedLocation} />
            <DateRangeFilter 
              onDateChange={setDateRange} 
              historicalData={adjustedHistoricalData}
            />
          </div>
        </section>

        {/* Filter Status Banner */}
        {(selectedLocation.district !== 'All' || dateRange.startDate !== ninetyDaysAgo) && (
          <section className="dashboard-section">
            <div className="filter-status-banner">
              <div className="filter-status-content">
                <span className="filter-status-icon">📍</span>
                <div className="filter-status-text">
                  <strong>
                    {selectedLocation.district !== 'All' 
                      ? `Viewing: ${selectedLocation.district}`
                      : 'All Tamil Nadu'
                    }
                  </strong>
                  {selectedLocation.taluk !== 'All' && <span> → {selectedLocation.taluk}</span>}
                  <span className="filter-status-details">
                    📅 {new Date(dateRange.startDate).toLocaleDateString('en-IN')} to {new Date(dateRange.endDate).toLocaleDateString('en-IN')} • 
                    {filteredBranchData.length} store{filteredBranchData.length !== 1 ? 's' : ''} • 
                    ₹{(finalKpiData.totalSales / 10000000).toFixed(2)} Cr total sales
                  </span>
                </div>
              </div>
              <button 
                className="filter-reset-btn"
                onClick={() => {
                  setSelectedLocation({ district: 'All', taluk: 'All' });
                  setDateRange({ startDate: ninetyDaysAgo, endDate: today });
                }}
              >
                Reset All Filters
              </button>
            </div>
          </section>
        )}

        {/* No Data Message */}
        {filteredBranchData.length === 0 && selectedLocation.district !== 'All' && (
          <section className="dashboard-section">
            <div className="no-data-message">
              <h3>⚠️ No stores found in this location</h3>
              <p>There are currently no stores in {selectedLocation.district}
                {selectedLocation.taluk !== 'All' && ` - ${selectedLocation.taluk}`}.
              </p>
              <p>Showing estimated data based on overall trends.</p>
            </div>
          </section>
        )}

        {/* KPI Section */}
        <section className="dashboard-section">
          <KPICards data={finalKpiData} />
        </section>

        {/* Main Chart - Sales Prediction */}
        <section className="dashboard-section">
          <div className="main-chart">
            <SalesPredictionChart
              historicalData={adjustedHistoricalData}
              predictedData={adjustedPredictedData}
            />
          </div>
        </section>

        {/* Analytics Grid */}
        <section className="dashboard-section">
          <div className="charts-grid">
            <CategoryChart categoryData={filteredCategoryData} />
            <BranchComparisonChart branchData={filteredBranchData} />
          </div>
        </section>

        {/* Hourly Trends */}
        <section className="dashboard-section">
          <div className="full-width-chart">
            <HourlyTrendsChart hourlyData={hourlyData} />
          </div>
        </section>

        {/* Product Analysis */}
        <section className="dashboard-section">
          <div className="charts-grid">
            <ProductAnalysisChart productData={filteredProductData} />
            <div className="chart-container">
              <h3 className="chart-title">📊 Category Distribution</h3>
              <div className="category-stats">
                {filteredCategoryData.map((cat, idx) => (
                  <div key={idx} className="category-stat-item">
                    <div className="stat-header">
                      <span className="stat-name">{cat.category}</span>
                      <span className="stat-growth">+{cat.growth}%</span>
                    </div>
                    <div className="stat-bar">
                      <div 
                        className="stat-fill" 
                        style={{ 
                          width: `${cat.percentage}%`,
                          background: `linear-gradient(90deg, ${
                            idx === 0 ? '#3b82f6' :
                            idx === 1 ? '#10b981' :
                            idx === 2 ? '#f59e0b' :
                            idx === 3 ? '#8b5cf6' : '#ec4899'
                          }, transparent)`
                        }}
                      />
                    </div>
                    <div className="stat-footer">
                      <span>{cat.percentage}%</span>
                      <span className="stat-amount">
                        ₹{(cat.sales / 10000000).toFixed(2)} Cr
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Product Table */}
        <section className="dashboard-section">
          <ProductTable productData={filteredProductData} />
        </section>

        {/* Insights Section */}
        <section className="dashboard-section">
          <div className="insights-grid">
            <div className="insight-card">
              <h3>📈 Key Insights</h3>
              <ul>
                <li>
                  {selectedLocation.district === 'All' 
                    ? 'Sales show strong upward trend with 11.5% growth across Tamil Nadu'
                    : `${selectedLocation.district} shows ${filteredBranchData.length > 0 ? filteredBranchData[0].growth.toFixed(1) : '0'}% growth rate`
                  }
                </li>
                <li>Peak sales hours: 6 PM with ₹12.1 Lakhs average</li>
                <li>
                  {selectedLocation.district === 'All'
                    ? 'Groceries & Staples category dominates at 32% market share'
                    : `${filteredCategoryData.length > 0 ? filteredCategoryData[0].category : 'Groceries'} leads in ${selectedLocation.district}`
                  }
                </li>
                <li>
                  {filteredBranchData.length > 0
                    ? `${filteredBranchData.sort((a, b) => b.sales - a.sales)[0].branch} shows highest revenue`
                    : 'Chennai-Ambattur branch shows highest revenue at ₹12.5 Crores'
                  }
                </li>
              </ul>
            </div>
            <div className="insight-card">
              <h3>🎯 Recommendations</h3>
              <ul>
                <li>Increase inventory for peak hours (5-7 PM) across all {selectedLocation.district !== 'All' ? selectedLocation.district : 'districts'}</li>
                <li>
                  {filteredCategoryData.length > 0
                    ? `Focus on ${filteredCategoryData.sort((a, b) => b.growth - a.growth)[0].category} - highest growth at ${filteredCategoryData.sort((a, b) => b.growth - a.growth)[0].growth}%`
                    : 'Focus on Fresh Produce category - highest growth at 12.3%'
                  }
                </li>
                <li>
                  {filteredBranchData.length > 0
                    ? `Replicate ${filteredBranchData.sort((a, b) => b.sales - a.sales)[0].branch}'s success strategies`
                    : 'Replicate Chennai-Ambattur\'s success in other taluks'
                  }
                </li>
                <li>Optimize staffing during peak hours to improve customer experience</li>
              </ul>
            </div>
            <div className="insight-card">
              <h3>🔮 30-Day Forecast</h3>
              <ul>
                <li>
                  Predicted sales: ₹{(finalKpiData.totalSales * 1.15 / 10000000).toFixed(2)} Crores (15% increase)
                </li>
                <li>
                  Expected transactions: {(finalKpiData.totalTransactions * 1.15).toLocaleString('en-IN')}+
                </li>
                <li>Confidence level: 95% for next 2 weeks</li>
                <li>
                  {selectedLocation.district === 'All'
                    ? 'Festival season expected to boost Tamil Nadu sales'
                    : `${selectedLocation.district} expected to benefit from local festivals`
                  }
                </li>
              </ul>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="dashboard-footer">
        <p>© 2025 Tamil Nadu Supermarket Chain - BI Analytics | All values in Indian Rupees (₹) | Last updated: {new Date().toLocaleTimeString()}</p>
      </footer>
    </div>
  );
}

export default App;
