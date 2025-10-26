import { useState } from 'react';
import { MapPin, Filter } from 'lucide-react';
import { tamilNaduData } from '../data/salesData';

const DistrictTalukFilter = ({ onFilterChange }) => {
  const [selectedDistrict, setSelectedDistrict] = useState('All');
  const [selectedTaluk, setSelectedTaluk] = useState('All');

  const handleDistrictChange = (district) => {
    setSelectedDistrict(district);
    setSelectedTaluk('All');
    onFilterChange({ district, taluk: 'All' });
  };

  const handleTalukChange = (taluk) => {
    setSelectedTaluk(taluk);
    onFilterChange({ district: selectedDistrict, taluk });
  };

  const availableTaluks = selectedDistrict !== 'All' 
    ? tamilNaduData.taluksByDistrict[selectedDistrict] || []
    : [];

  return (
    <div className="filter-container">
      <div className="filter-header">
        <Filter size={20} />
        <h3>Location Filter</h3>
      </div>
      
      <div className="filter-group">
        <label>
          <MapPin size={16} />
          District
        </label>
        <select 
          value={selectedDistrict} 
          onChange={(e) => handleDistrictChange(e.target.value)}
          className="filter-select"
        >
          <option value="All">All Districts</option>
          {tamilNaduData.districts.map(district => (
            <option key={district} value={district}>{district}</option>
          ))}
        </select>
      </div>

      {selectedDistrict !== 'All' && (
        <div className="filter-group">
          <label>
            <MapPin size={16} />
            Taluk
          </label>
          <select 
            value={selectedTaluk} 
            onChange={(e) => handleTalukChange(e.target.value)}
            className="filter-select"
          >
            <option value="All">All Taluks</option>
            {availableTaluks.map(taluk => (
              <option key={taluk} value={taluk}>{taluk}</option>
            ))}
          </select>
        </div>
      )}

      {selectedDistrict !== 'All' && (
        <div className="filter-summary">
          <p>Showing data for: <strong>{selectedDistrict}</strong>
          {selectedTaluk !== 'All' && <> - <strong>{selectedTaluk}</strong></>}
          </p>
        </div>
      )}
    </div>
  );
};

export default DistrictTalukFilter;
