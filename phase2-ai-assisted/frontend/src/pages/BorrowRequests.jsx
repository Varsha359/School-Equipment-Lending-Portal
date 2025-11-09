import { useEffect, useState } from 'react';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';
import './BorrowRequests.css';

const BorrowRequests = () => {
  const { user } = useAuth();
  const [requests, setRequests] = useState([]);
  const [filteredRequests, setFilteredRequests] = useState([]);
  const [loading, setLoading] = useState(true);
  const [statusFilter, setStatusFilter] = useState('');
  const [message, setMessage] = useState('');

  useEffect(() => {
    fetchRequests();
  }, []);

  useEffect(() => {
    filterRequests();
  }, [requests, statusFilter]);

  const fetchRequests = async () => {
    try {
      const response = await axios.get('/api/borrow');
      setRequests(response.data);
      setFilteredRequests(response.data);
    } catch (error) {
      console.error('Error fetching requests:', error);
      setMessage('Error loading requests');
    } finally {
      setLoading(false);
    }
  };

  const filterRequests = () => {
    if (statusFilter) {
      setFilteredRequests(requests.filter((req) => req.status === statusFilter));
    } else {
      setFilteredRequests(requests);
    }
  };

  const handleApprove = async (id) => {
    try {
      await axios.put(`/api/borrow/${id}/approve`);
      setMessage('Request approved successfully');
      fetchRequests();
      setTimeout(() => setMessage(''), 3000);
    } catch (error) {
      setMessage(error.response?.data?.message || 'Error approving request');
    }
  };

  const handleReject = async (id) => {
    if (!window.confirm('Are you sure you want to reject this request?')) {
      return;
    }
    try {
      await axios.put(`/api/borrow/${id}/reject`);
      setMessage('Request rejected');
      fetchRequests();
      setTimeout(() => setMessage(''), 3000);
    } catch (error) {
      setMessage(error.response?.data?.message || 'Error rejecting request');
    }
  };

  const handleIssue = async (id) => {
    try {
      await axios.put(`/api/borrow/${id}/issue`);
      setMessage('Equipment issued successfully');
      fetchRequests();
      setTimeout(() => setMessage(''), 3000);
    } catch (error) {
      setMessage(error.response?.data?.message || 'Error issuing equipment');
    }
  };

  const handleReturn = async (id) => {
    try {
      await axios.put(`/api/borrow/${id}/return`);
      setMessage('Equipment returned successfully');
      fetchRequests();
      setTimeout(() => setMessage(''), 3000);
    } catch (error) {
      setMessage(error.response?.data?.message || 'Error marking as returned');
    }
  };

  const getStatusBadge = (status) => {
    const badges = {
      pending: 'badge-warning',
      approved: 'badge-info',
      rejected: 'badge-danger',
      issued: 'badge-success',
      returned: 'badge-secondary'
    };
    return badges[status] || 'badge-secondary';
  };

  const formatDate = (date) => {
    return new Date(date).toLocaleDateString();
  };

  if (loading) {
    return <div className="loading">Loading requests...</div>;
  }

  return (
    <div className="borrow-requests">
      <div className="page-header">
        <h1>Manage Borrow Requests</h1>
        <div className="filter-group">
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
          >
            <option value="">All Status</option>
            <option value="pending">Pending</option>
            <option value="approved">Approved</option>
            <option value="rejected">Rejected</option>
            <option value="issued">Issued</option>
            <option value="returned">Returned</option>
          </select>
        </div>
      </div>

      {message && (
        <div className={`alert ${message.includes('Error') ? 'alert-error' : 'alert-success'}`}>
          {message}
        </div>
      )}

      <div className="requests-list">
        {filteredRequests.length === 0 ? (
          <p className="no-results">No requests found.</p>
        ) : (
          filteredRequests.map((request) => (
            <div key={request._id} className="request-card">
              <div className="request-header">
                <div>
                  <h3>{request.equipment.name}</h3>
                  <p className="request-meta">
                    Requested by {request.borrower.name} ({request.borrower.email})
                  </p>
                </div>
                <span className={`badge ${getStatusBadge(request.status)}`}>
                  {request.status}
                </span>
              </div>

              <div className="request-details">
                <div className="detail-row">
                  <span className="detail-label">Category:</span>
                  <span>{request.equipment.category}</span>
                </div>
                <div className="detail-row">
                  <span className="detail-label">Quantity:</span>
                  <span>{request.quantity}</span>
                </div>
                <div className="detail-row">
                  <span className="detail-label">Borrow Date:</span>
                  <span>{formatDate(request.borrowDate)}</span>
                </div>
                <div className="detail-row">
                  <span className="detail-label">Return Date:</span>
                  <span>{formatDate(request.returnDate)}</span>
                </div>
                {request.notes && (
                  <div className="detail-row">
                    <span className="detail-label">Notes:</span>
                    <span>{request.notes}</span>
                  </div>
                )}
                {request.approvedBy && (
                  <div className="detail-row">
                    <span className="detail-label">
                      {request.status === 'rejected' ? 'Rejected' : 'Approved'} by:
                    </span>
                    <span>{request.approvedBy.name}</span>
                  </div>
                )}
              </div>

              <div className="request-actions">
                {request.status === 'pending' && (
                  <>
                    <button
                      className="btn btn-success"
                      onClick={() => handleApprove(request._id)}
                    >
                      Approve
                    </button>
                    <button
                      className="btn btn-danger"
                      onClick={() => handleReject(request._id)}
                    >
                      Reject
                    </button>
                  </>
                )}
                {request.status === 'approved' && (
                  <button
                    className="btn btn-primary"
                    onClick={() => handleIssue(request._id)}
                  >
                    Issue Equipment
                  </button>
                )}
                {request.status === 'issued' && (
                  <button
                    className="btn btn-success"
                    onClick={() => handleReturn(request._id)}
                  >
                    Mark as Returned
                  </button>
                )}
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default BorrowRequests;

