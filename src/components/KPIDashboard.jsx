import { TrendingUp, TrendingDown, DollarSign, ShoppingCart, Users, Target } from 'lucide-react';

const KPICard = ({ title, value, change, icon: Icon, trend, format = 'number' }) => {
  const isPositive = trend === 'up';
  
  const formatValue = (val) => {
    if (format === 'currency') return `$${val.toLocaleString()}`;
    if (format === 'percentage') return `${val}%`;
    if (format === 'decimal') return val.toFixed(1);
    return val.toLocaleString();
  };

  return (
    <div className="kpi-card">
      <div className="kpi-header">
        <div className="kpi-icon-wrapper">
          <Icon className="kpi-icon" size={24} />
        </div>
        <div className={`kpi-trend ${isPositive ? 'positive' : 'negative'}`}>
          {isPositive ? <TrendingUp size={16} /> : <TrendingDown size={16} />}
          <span>{change}%</span>
        </div>
      </div>
      <div className="kpi-body">
        <h3 className="kpi-title">{title}</h3>
        <p className="kpi-value">{formatValue(value)}</p>
      </div>
    </div>
  );
};

const KPIDashboard = ({ kpiData }) => {
  return (
    <div className="kpi-grid">
      <KPICard
        title="Total Sales"
        value={kpiData.totalSales}
        change={kpiData.growthRate}
        icon={DollarSign}
        trend="up"
        format="currency"
      />
      <KPICard
        title="Transactions"
        value={kpiData.totalTransactions}
        change={8.2}
        icon={ShoppingCart}
        trend="up"
        format="number"
      />
      <KPICard
        title="Avg Ticket Size"
        value={kpiData.averageTicket}
        change={3.5}
        icon={Target}
        trend="up"
        format="currency"
      />
      <KPICard
        title="Customer Rating"
        value={kpiData.customerSatisfaction}
        change={2.1}
        icon={Users}
        trend="up"
        format="decimal"
      />
    </div>
  );
};

export default KPIDashboard;
