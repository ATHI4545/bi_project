import { TrendingUp, ShoppingCart, Users, DollarSign, Target, Star, MapPin } from 'lucide-react';

// Format currency in Indian Rupees
const formatINR = (amount) => {
  if (amount >= 10000000) { // 1 Crore or more
    return `₹${(amount / 10000000).toFixed(2)} Cr`;
  } else if (amount >= 100000) { // 1 Lakh or more
    return `₹${(amount / 100000).toFixed(2)} L`;
  } else if (amount >= 1000) {
    return `₹${(amount / 1000).toFixed(2)} K`;
  }
  return `₹${amount.toFixed(2)}`;
};

const KPICards = ({ data }) => {
  const kpis = [
    {
      title: 'Total Sales',
      value: formatINR(data.totalSales),
      change: `+${data.growthRate}%`,
      icon: DollarSign,
      color: '#10b981',
      bgColor: 'rgba(16, 185, 129, 0.1)',
    },
    {
      title: 'Total Transactions',
      value: data.totalTransactions.toLocaleString('en-IN'),
      change: '+8.2%',
      icon: ShoppingCart,
      color: '#3b82f6',
      bgColor: 'rgba(59, 130, 246, 0.1)',
    },
    {
      title: 'Avg Transaction',
      value: `₹${data.averageTicket.toLocaleString('en-IN')}`,
      change: '+5.3%',
      icon: Target,
      color: '#8b5cf6',
      bgColor: 'rgba(139, 92, 246, 0.1)',
    },
    {
      title: 'Top Location',
      value: data.topDistrict || 'Chennai',
      change: data.topBranch,
      icon: MapPin,
      color: '#f59e0b',
      bgColor: 'rgba(245, 158, 11, 0.1)',
    },
  ];

  return (
    <div className="kpi-grid">
      {kpis.map((kpi, index) => {
        const Icon = kpi.icon;
        return (
          <div key={index} className="kpi-card">
            <div className="kpi-header">
              <div className="kpi-icon" style={{ backgroundColor: kpi.bgColor }}>
                <Icon size={24} color={kpi.color} />
              </div>
              <span className="kpi-change" style={{ color: kpi.color }}>
                <TrendingUp size={14} />
                {kpi.change}
              </span>
            </div>
            <div className="kpi-content">
              <h3 className="kpi-value">{kpi.value}</h3>
              <p className="kpi-title">{kpi.title}</p>
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default KPICards;
