import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useParams, useNavigate } from 'react-router-dom';

function ItemDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [item, setItem] = useState(null);
  const [claims, setClaims] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [claimDescription, setClaimDescription] = useState('');
  const [submittingClaim, setSubmittingClaim] = useState(false);
  const [claimSuccess, setClaimSuccess] = useState('');

  const userId = localStorage.getItem('userId');

  useEffect(() => {
    fetchItem();
    if (userId) {
      fetchClaims();
    }
  }, [id, userId]);

  const fetchItem = async () => {
    try {
      const response = await axios.get(`/api/items/${id}`);
      setItem(response.data);
      setLoading(false);
    } catch (err) {
      setError('Failed to load item details');
      setLoading(false);
    }
  };

  const fetchClaims = async () => {
    try {
      const response = await axios.get(`/api/claims/item/${id}`);
      setClaims(response.data);
    } catch (err) {
      console.error('Failed to load claims');
    }
  };

  const handleClaimSubmit = async (e) => {
    e.preventDefault();
    if (!userId) {
      alert('Please login to claim an item');
      navigate('/login');
      return;
    }

    setSubmittingClaim(true);
    try {
      await axios.post('/api/claims', {
        item_id: id,
        claimer_id: userId,
        description: claimDescription
      });
      setClaimSuccess('Claim submitted successfully!');
      setClaimDescription('');
      setTimeout(() => fetchClaims(), 1000);
    } catch (err) {
      setError(err.response?.data?.error || 'Failed to submit claim');
    } finally {
      setSubmittingClaim(false);
    }
  };

  const handleApprove = async (claimId) => {
    try {
      await axios.put(`/api/claims/${claimId}`, { status: 'approved' });
      setClaimSuccess('Claim approved!');
      fetchClaims();
      fetchItem();
    } catch (err) {
      setError('Failed to approve claim');
    }
  };

  const handleReject = async (claimId) => {
    try {
      await axios.put(`/api/claims/${claimId}`, { status: 'rejected' });
      setClaimSuccess('Claim rejected');
      fetchClaims();
    } catch (err) {
      setError('Failed to reject claim');
    }
  };

  if (loading) return <div className="container"><p>Loading...</p></div>;
  if (error) return <div className="container"><div className="alert alert-error">{error}</div></div>;
  if (!item) return <div className="container"><p>Item not found</p></div>;

  return (
    <div className="container">
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '30px' }}>
        {/* Item Details */}
        <div>
          {item.photo_url && (
            <img src={item.photo_url} alt={item.title} style={{ width: '100%', borderRadius: '8px', marginBottom: '20px' }} />
          )}
          <div className="card">
            <h2>{item.title}</h2>
            <span className={`badge badge-${item.status}`} style={{ marginBottom: '15px' }}>{item.status}</span>
            
            <p><strong>Description:</strong></p>
            <p>{item.description}</p>
            
            <p><strong>Category:</strong> {item.category || '-'}</p>
            <p><strong>Location Lost:</strong> {item.location || '-'}</p>
            <p><strong>Date Lost:</strong> {item.date_lost ? new Date(item.date_lost).toLocaleDateString() : '-'}</p>
            <p><strong>Reported:</strong> {new Date(item.created_at).toLocaleDateString()}</p>

            {userId === item.user_id && (
              <button
                onClick={() => {
                  if (window.confirm('Delete this item?')) {
                    axios.delete(`/api/items/${id}`).then(() => navigate('/search'));
                  }
                }}
                className="btn btn-danger"
                style={{ marginTop: '15px', width: '100%' }}
              >
                Delete Item
              </button>
            )}
          </div>
        </div>

        {/* Claims Section */}
        <div>
          <div className="card">
            <h3>Claim this Item</h3>
            
            {claimSuccess && <div className="alert alert-success">{claimSuccess}</div>}
            {error && <div className="alert alert-error">{error}</div>}

            {item.status === 'lost' ? (
              <form onSubmit={handleClaimSubmit}>
                <div className="form-group">
                  <label>Why do you claim this item?</label>
                  <textarea
                    value={claimDescription}
                    onChange={(e) => setClaimDescription(e.target.value)}
                    placeholder="Describe how you found it or identify unique features..."
                    required
                  ></textarea>
                </div>
                <button type="submit" className="btn btn-success" style={{ width: '100%' }} disabled={submittingClaim}>
                  {submittingClaim ? 'Submitting...' : 'Submit Claim'}
                </button>
              </form>
            ) : (
              <p style={{ color: '#666' }}>This item has already been claimed.</p>
            )}
          </div>

          {claims.length > 0 && (
            <div className="card" style={{ marginTop: '20px' }}>
              <h3>Claims ({claims.length})</h3>
              {claims.map(claim => (
                <div key={claim.id} style={{ borderBottom: '1px solid #eee', paddingBottom: '15px', marginBottom: '15px' }}>
                  <p><strong>{claim.name}</strong></p>
                  <p style={{ color: '#666', fontSize: '14px' }}>{claim.description}</p>
                  <p style={{ fontSize: '12px', color: '#999' }}>
                    Status: <span className={`badge badge-${claim.status}`}>{claim.status}</span>
                  </p>
                  <p style={{ fontSize: '12px', color: '#999' }}>Phone: {claim.phone}</p>

                  {userId === item.user_id && claim.status === 'pending' && (
                    <div style={{ marginTop: '10px' }}>
                      <button
                        onClick={() => handleApprove(claim.id)}
                        className="btn btn-success"
                        style={{ marginRight: '10px' }}
                      >
                        Approve
                      </button>
                      <button
                        onClick={() => handleReject(claim.id)}
                        className="btn btn-danger"
                      >
                        Reject
                      </button>
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default ItemDetail;
