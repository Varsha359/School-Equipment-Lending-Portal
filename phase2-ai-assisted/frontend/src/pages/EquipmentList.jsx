import { useEffect, useState } from 'react';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';
import BorrowModal from '../components/BorrowModal';
import './EquipmentList.css';

const EquipmentList = () => {
  const { user } = useAuth();
  const [equipment, setEquipment] = useState([]);
  const [filteredEquipment, setFilteredEquipment] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('');
  const [availabilityFilter, setAvailabilityFilter] = useState('');
  const [selectedEquipment, setSelectedEquipment] = useState(null);
  const [showBorrowModal, setShowBorrowModal] = useState(false);

  useEffect(() => {
    fetchEquipment();
  }, []);

  useEffect(() => {
    filterEquipment();
  }, [equipment, searchTerm, categoryFilter, availabilityFilter]);

  const fetchEquipment = async () => {
    try {
      const response = await axios.get('/api/equipment');
      setEquipment(response.data);
      setFilteredEquipment(response.data);
    } catch (error) {
      console.error('Error fetching equipment:', error);
    } finally {
      setLoading(false);
    }
  };

  const filterEquipment = () => {
    let filtered = [...equipment];

    if (searchTerm) {
      filtered = filtered.filter(
        (item) =>
          item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
          (item.description &&
            item.description.toLowerCase().includes(searchTerm.toLowerCase()))
      );
    }

    if (categoryFilter) {
      filtered = filtered.filter((item) => item.category === categoryFilter);
    }

    if (availabilityFilter === 'available') {
      filtered = filtered.filter((item) => item.availableQuantity > 0);
    } else if (availabilityFilter === 'unavailable') {
      filtered = filtered.filter((item) => item.availableQuantity === 0);
    }

    setFilteredEquipment(filtered);
  };

  const handleBorrowClick = (item) => {
    setSelectedEquipment(item);
    setShowBorrowModal(true);
  };

  const handleBorrowSuccess = () => {
    setShowBorrowModal(false);
    setSelectedEquipment(null);
    fetchEquipment();
  };

  const getCategoryColor = (category) => {
    const colors = {
      sports: '#28a745',
      lab: '#17a2b8',
      camera: '#ffc107',
      musical: '#dc3545',
      project: '#6f42c1',
      other: '#6c757d'
    };
    return colors[category] || '#6c757d';
  };

  const getConditionBadge = (condition) => {
    const badges = {
      excellent: 'badge-success',
      good: 'badge-info',
      fair: 'badge-warning',
      poor: 'badge-danger'
    };
    return badges[condition] || 'badge-secondary';
  };

  if (loading) {
    return <div className="loading">Loading equipment...</div>;
  }

  return (
    <div className="equipment-list">
      <h1>Equipment Catalog</h1>

      <div className="filters">
        <div className="filter-group">
          <input
            type="text"
            placeholder="Search equipment..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="search-input"
          />
        </div>
        <div className="filter-group">
          <select
            value={categoryFilter}
            onChange={(e) => setCategoryFilter(e.target.value)}
          >
            <option value="">All Categories</option>
            <option value="sports">Sports</option>
            <option value="lab">Lab Equipment</option>
            <option value="camera">Camera</option>
            <option value="musical">Musical Instruments</option>
            <option value="project">Project Materials</option>
            <option value="other">Other</option>
          </select>
        </div>
        <div className="filter-group">
          <select
            value={availabilityFilter}
            onChange={(e) => setAvailabilityFilter(e.target.value)}
          >
            <option value="">All Availability</option>
            <option value="available">Available</option>
            <option value="unavailable">Unavailable</option>
          </select>
        </div>
      </div>

      <div className="equipment-grid">
        {filteredEquipment.length === 0 ? (
          <p className="no-results">No equipment found.</p>
        ) : (
          filteredEquipment.map((item) => (
            <div key={item._id} className="equipment-card">
              <div
                className="equipment-category"
                style={{ backgroundColor: getCategoryColor(item.category) }}
              >
                {item.category}
              </div>
              <h3>{item.name}</h3>
              {item.description && <p className="equipment-description">{item.description}</p>}
              <div className="equipment-details">
                <div className="detail-item">
                  <span className="detail-label">Condition:</span>
                  <span className={`badge ${getConditionBadge(item.condition)}`}>
                    {item.condition}
                  </span>
                </div>
                <div className="detail-item">
                  <span className="detail-label">Total Quantity:</span>
                  <span>{item.quantity}</span>
                </div>
                <div className="detail-item">
                  <span className="detail-label">Available:</span>
                  <span
                    className={
                      item.availableQuantity > 0 ? 'available' : 'unavailable'
                    }
                  >
                    {item.availableQuantity}
                  </span>
                </div>
              </div>
              {user && item.availableQuantity > 0 && (
                <button
                  className="btn btn-primary"
                  onClick={() => handleBorrowClick(item)}
                >
                  Request to Borrow
                </button>
              )}
              {item.availableQuantity === 0 && (
                <button className="btn btn-secondary" disabled>
                  Not Available
                </button>
              )}
            </div>
          ))
        )}
      </div>

      {showBorrowModal && selectedEquipment && (
        <BorrowModal
          equipment={selectedEquipment}
          onClose={() => setShowBorrowModal(false)}
          onSuccess={handleBorrowSuccess}
        />
      )}
    </div>
  );
};

export default EquipmentList;

