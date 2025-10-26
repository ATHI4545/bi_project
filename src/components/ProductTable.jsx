import { TrendingUp, Package, MapPin } from 'lucide-react';

const ProductTable = ({ productData }) => {
  // Sort by sales descending
  const sortedProducts = [...productData].sort((a, b) => b.sales - a.sales);

  const formatINR = (amount) => {
    if (amount >= 10000000) {
      return `₹${(amount / 10000000).toFixed(2)} Cr`;
    } else if (amount >= 100000) {
      return `₹${(amount / 100000).toFixed(2)} L`;
    }
    return `₹${amount.toLocaleString('en-IN')}`;
  };

  return (
    <div className="product-table-container">
      <h3 className="table-title">
        <Package size={24} />
        Product Performance Analysis
      </h3>
      <div className="table-wrapper">
        <table className="product-table">
          <thead>
            <tr>
              <th>Rank</th>
              <th>Product Name</th>
              <th>Category</th>
              <th>Sales</th>
              <th>Units Sold</th>
              <th>Avg Price</th>
              <th>Growth</th>
              <th>Top District</th>
            </tr>
          </thead>
          <tbody>
            {sortedProducts.map((product, index) => (
              <tr key={index}>
                <td className="rank-cell">
                  {index + 1 <= 3 ? (
                    <span className={`medal medal-${index + 1}`}>#{index + 1}</span>
                  ) : (
                    <span className="rank-number">#{index + 1}</span>
                  )}
                </td>
                <td className="product-name">{product.product}</td>
                <td className="category-badge">
                  <span className="badge">{product.category}</span>
                </td>
                <td className="sales-cell">{formatINR(product.sales)}</td>
                <td className="units-cell">{product.units.toLocaleString('en-IN')}</td>
                <td className="price-cell">₹{product.avgPrice}</td>
                <td className="growth-cell">
                  <span className={`growth-badge ${product.growth > 10 ? 'high' : 'medium'}`}>
                    <TrendingUp size={14} />
                    +{product.growth}%
                  </span>
                </td>
                <td className="district-cell">
                  <span className="district-tag">
                    <MapPin size={14} />
                    {product.topDistrict}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default ProductTable;
