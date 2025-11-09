import { useEffect, useState } from 'react';
import axios from 'axios';
import EquipmentFormModal from '../components/EquipmentFormModal';
import './EquipmentManage.css';

const EquipmentManage = () => {
  const [equipment, setEquipment] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [editingEquipment, setEditingEquipment] = useState(null);
  const [message, setMessage] = useState('');

  useEffect(() => {
    fetchEquipment();
  }, []);

  const fetchEquipment = async () => {
    try {
      const response = await axios.get('/api/equipment');
      setEquipment(response.data);
    } catch (error) {
      console.error('Error fetching equipment:', error);
      setMessage('Error loading equipment');
    } finally {
      setLoading(false);
    }
  };

  const handleAdd = () => {
    setEditingEquipment(null);
    setShowModal(true);
  };

  const handleEdit = (item) => {
    setEditingEquipment(item);
    setShowModal(true);
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this equipment?')) {
      return;
    }

    try {
      await axios.delete(`/api/equipment/${id}`);
      setMessage('Equipment deleted successfully');
      fetchEquipment();
      setTimeout(() => setMessage(''), 3000);
    } catch (error) {
      setMessage(error.response?.data?.message || 'Error deleting equipment');
    }
  };

  const handleModalClose = () => {
    setShowModal(false);
    setEditingEquipment(null);
  };

  const handleModalSuccess = () => {
    setShowModal(false);
    setEditingEquipment(null);
    setMessage(editingEquipment ? 'Equipment updated successfully' : 'Equipment added successfully');
    fetchEquipment();
    setTimeout(() => setMessage(''), 3000);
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

  if (loading) {
    return <div className="loading">Loading equipment...</div>;
  }

  return (
    <div className="equipment-manage">
      <div className="page-header">
        <h1>Manage Equipment</h1>
        <button className="btn btn-primary" onClick={handleAdd}>
          Add New Equipment
        </button>
      </div>

      {message && (
        <div className={`alert ${message.includes('Error') ? 'alert-error' : 'alert-success'}`}>
          {message}
        </div>
      )}

      <div className="equipment-table-container">
        <table className="equipment-table">
          <thead>
            <tr>
              <th>Name</th>
              <th>Category</th>
              <th>Condition</th>
              <th>Quantity</th>
              <th>Available</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {equipment.length === 0 ? (
              <tr>
                <td colSpan="6" className="no-data">
                  No equipment found. Add your first item!
                </td>
              </tr>
            ) : (
              equipment.map((item) => (
                <tr key={item._id}>
                  <td>{item.name}</td>
                  <td>
                    <span
                      className="category-badge"
                      style={{ backgroundColor: getCategoryColor(item.category) }}
                    >
                      {item.category}
                    </span>
                  </td>
                  <td>
                    <span className={`badge badge-${item.condition === 'excellent' ? 'success' : item.condition === 'good' ? 'info' : item.condition === 'fair' ? 'warning' : 'danger'}`}>
                      {item.condition}
                    </span>
                  </td>
                  <td>{item.quantity}</td>
                  <td>
                    <span className={item.availableQuantity > 0 ? 'available' : 'unavailable'}>
                      {item.availableQuantity}
                    </span>
                  </td>
                  <td>
                    <div className="action-buttons">
                      <button
                        className="btn btn-secondary"
                        onClick={() => handleEdit(item)}
                      >
                        Edit
                      </button>
                      <button
                        className="btn btn-danger"
                        onClick={() => handleDelete(item._id)}
                      >
                        Delete
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {showModal && (
        <EquipmentFormModal
          equipment={editingEquipment}
          onClose={handleModalClose}
          onSuccess={handleModalSuccess}
        />
      )}
    </div>
  );
};

export default EquipmentManage;

