import { useEffect, useState } from 'react';
import axios from 'axios';
import './MyRequests.css';

const MyRequests = () => {
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchRequests();
  }, []);

  const fetchRequests = async () => {
    try {
      const response = await axios.get('/api/borrow/my-requests');
      setRequests(response.data);
    } catch (error) {
      console.error('Error fetching requests:', error);
    } finally {
      setLoading(false);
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
    return <div className="loading">Loading your requests...</div>;
  }

  return (
    <div className="my-requests">
      <h1>My Borrow Requests</h1>

      <div className="requests-list">
        {requests.length === 0 ? (
          <p className="no-results">You haven't made any requests yet.</p>
        ) : (
          requests.map((request) => (
            <div key={request._id} className="request-card">
              <div className="request-header">
                <div>
                  <h3>{request.equipment.name}</h3>
                  <p className="request-meta">Category: {request.equipment.category}</p>
                </div>
                <span className={`badge ${getStatusBadge(request.status)}`}>
                  {request.status}
                </span>
              </div>

              <div className="request-details">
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
                {request.issuedAt && (
                  <div className="detail-row">
                    <span className="detail-label">Issued At:</span>
                    <span>{formatDate(request.issuedAt)}</span>
                  </div>
                )}
                {request.returnedAt && (
                  <div className="detail-row">
                    <span className="detail-label">Returned At:</span>
                    <span>{formatDate(request.returnedAt)}</span>
                  </div>
                )}
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default MyRequests;

