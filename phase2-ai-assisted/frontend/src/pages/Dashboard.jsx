import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import axios from 'axios';
import './Dashboard.css';

const Dashboard = () => {
  const { user } = useAuth();
  const [stats, setStats] = useState({
    totalEquipment: 0,
    availableEquipment: 0,
    myRequests: 0,
    pendingRequests: 0
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchStats();
  }, []);

  const fetchStats = async () => {
    try {
      const [equipmentRes, myRequestsRes, allRequestsRes] = await Promise.all([
        axios.get('/api/equipment'),
        axios.get('/api/borrow/my-requests'),
        ['staff', 'admin'].includes(user?.role)
          ? axios.get('/api/borrow?status=pending')
          : Promise.resolve({ data: [] })
      ]);

      const totalEquipment = equipmentRes.data.length;
      const availableEquipment = equipmentRes.data.filter(
        (eq) => eq.availableQuantity > 0
      ).length;
      const myRequests = myRequestsRes.data.length;
      const pendingRequests = allRequestsRes.data.length;

      setStats({
        totalEquipment,
        availableEquipment,
        myRequests,
        pendingRequests
      });
    } catch (error) {
      console.error('Error fetching stats:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <div className="loading">Loading dashboard...</div>;
  }

  return (
    <div className="dashboard">
      <h1>Welcome, {user?.name}!</h1>
      <p className="dashboard-subtitle">Role: {user?.role}</p>

      <div className="stats-grid">
        <div className="stat-card">
          <h3>Total Equipment</h3>
          <p className="stat-number">{stats.totalEquipment}</p>
          <Link to="/equipment" className="stat-link">
            View All →
          </Link>
        </div>

        <div className="stat-card">
          <h3>Available Equipment</h3>
          <p className="stat-number">{stats.availableEquipment}</p>
          <Link to="/equipment" className="stat-link">
            Browse →
          </Link>
        </div>

        <div className="stat-card">
          <h3>My Requests</h3>
          <p className="stat-number">{stats.myRequests}</p>
          <Link to="/my-requests" className="stat-link">
            View Requests →
          </Link>
        </div>

        {['staff', 'admin'].includes(user?.role) && (
          <div className="stat-card">
            <h3>Pending Requests</h3>
            <p className="stat-number">{stats.pendingRequests}</p>
            <Link to="/requests" className="stat-link">
              Manage →
            </Link>
          </div>
        )}
      </div>

      <div className="dashboard-actions">
        <Link to="/equipment" className="btn btn-primary">
          Browse Equipment
        </Link>
        <Link to="/my-requests" className="btn btn-secondary">
          My Requests
        </Link>
        {user?.role === 'admin' && (
          <Link to="/equipment/manage" className="btn btn-success">
            Manage Equipment
          </Link>
        )}
        {['staff', 'admin'].includes(user?.role) && (
          <Link to="/requests" className="btn btn-secondary">
            Manage Requests
          </Link>
        )}
      </div>
    </div>
  );
};

export default Dashboard;

