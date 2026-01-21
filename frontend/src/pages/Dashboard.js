import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';

function Dashboard() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchItems();
  }, []);

  const fetchItems = async () => {
    try {
      const response = await axios.get('/api/items?status=lost');
      setItems(response.data.slice(0, 6)); // Show first 6 items
      setLoading(false);
    } catch (err) {
      setError('Failed to load items');
      setLoading(false);
    }
  };

  if (loading) return <div className="container"><p>Loading...</p></div>;
  if (error) return <div className="container"><div className="alert alert-error">{error}</div></div>;

  return (
    <div className="container">
      <div style={{ textAlign: 'center', marginBottom: '40px' }}>
        <h2 style={{ fontSize: '32px', marginBottom: '10px' }}>Welcome to Digital Lost & Found</h2>
        <p style={{ fontSize: '16px', color: '#666' }}>
          Help find lost items on campus or report your missing belongings
        </p>
        <Link to="/search" className="btn btn-primary" style={{ marginTop: '15px' }}>
          Search All Items
        </Link>
      </div>

      <h3 style={{ marginBottom: '20px' }}>Recently Reported Items</h3>
      <div className="grid">
        {items.length > 0 ? (
          items.map(item => (
            <div key={item.id} className="card">
              {item.photo_url && (
                <img src={item.photo_url} alt={item.title} className="card-image" />
              )}
              <h3 className="card-title">{item.title}</h3>
              <p className="card-text">{item.description?.substring(0, 100)}...</p>
              <p className="card-text"><strong>Category:</strong> {item.category || 'Not specified'}</p>
              <p className="card-text"><strong>Location:</strong> {item.location || 'Not specified'}</p>
              <div className="card-meta">
                <span className="badge badge-lost">Lost</span>
                <Link to={`/item/${item.id}`} style={{ color: '#667eea', textDecoration: 'none' }}>
                  View Details →
                </Link>
              </div>
            </div>
          ))
        ) : (
          <p>No lost items reported yet.</p>
        )}
      </div>
    </div>
  );
}

export default Dashboard;
